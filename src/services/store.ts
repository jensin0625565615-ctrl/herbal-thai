import {
  HerbalCategory,
  HerbalRecipe,
  RecipeRevision,
  UserProfile,
  AdminRole,
  RecipeStatus,
  OcrHistoryRecord
} from '../types';
import {
  DEFAULT_CATEGORIES,
  INITIAL_RECIPES,
  DEFAULT_USERS,
  INITIAL_REVISIONS
} from '../data/defaultData';
import { getHerbImageByContext } from '../utils/helpers';

const STORAGE_KEYS = {
  RECIPES: 'thai_herbal_recipes_v2',
  CATEGORIES: 'thai_herbal_categories_v2',
  REVISIONS: 'thai_herbal_revisions_v2',
  USERS: 'thai_herbal_users_v2',
  CURRENT_USER: 'thai_herbal_current_user_v2',
  OCR_HISTORY: 'thai_herbal_ocr_history_v2',
  DELETED_RECIPES: 'thai_herbal_deleted_recipes_v2'
};

// Store state class with event subscription support
class HerbalDataStore {
  private recipes: HerbalRecipe[] = [];
  private categories: HerbalCategory[] = [];
  private revisions: RecipeRevision[] = [];
  private users: UserProfile[] = [];
  private ocrHistory: OcrHistoryRecord[] = [];
  private deletedRecipeIds: Set<string> = new Set();
  private currentUser: UserProfile = DEFAULT_USERS[0]; // Default Super Admin
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.loadInitialData();
    this.checkAndImportUrlData();
    this.syncWithServer();
    // Auto-sync with server every 3 seconds to keep all users updated in real-time
    setInterval(() => this.syncWithServer(), 3000);
    if (typeof window !== 'undefined') {
      window.addEventListener('focus', () => this.syncWithServer());
      window.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          this.syncWithServer();
        }
      });
    }
  }

  // Check if URL has encoded data payload (e.g. ?data=... or ?d=...)
  public checkAndImportUrlData(): boolean {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const encodedData = urlParams.get('data') || urlParams.get('d') || urlParams.get('syncData');
      if (encodedData) {
        const decodedJson = decodeURIComponent(escape(atob(encodedData)));
        const parsed = JSON.parse(decodedJson);
        if (parsed && (Array.isArray(parsed.recipes) || Array.isArray(parsed.categories))) {
          this.importDataPackage(parsed);
          return true;
        }
      }
    } catch (e) {
      console.warn('Error parsing URL data payload:', e);
    }
    return false;
  }

  // Export full package as encoded string or JSON object
  public exportDataPackage() {
    return {
      recipes: this.recipes,
      categories: this.categories,
      exportedAt: new Date().toISOString()
    };
  }

  // Import external package into local store and sync
  public importDataPackage(pkg: { recipes?: HerbalRecipe[]; categories?: HerbalCategory[] }) {
    let changed = false;
    if (Array.isArray(pkg.recipes) && pkg.recipes.length > 0) {
      const recipeMap = new Map<string, HerbalRecipe>();
      this.recipes.forEach((r) => recipeMap.set(r.id, r));
      pkg.recipes.forEach((newR) => {
        if (newR.id && newR.recipe_name && !this.deletedRecipeIds.has(newR.id)) {
          const formattedRecipe: HerbalRecipe = {
            ...newR,
            status: newR.status || 'published',
            updated_at: newR.updated_at || newR.created_at || new Date().toISOString()
          };
          const existing = recipeMap.get(newR.id);
          if (!existing) {
            recipeMap.set(newR.id, formattedRecipe);
            changed = true;
          } else {
            const existingTime = new Date(existing.updated_at || existing.created_at || 0).getTime();
            const newTime = new Date(formattedRecipe.updated_at).getTime();
            if (newTime >= existingTime) {
              recipeMap.set(newR.id, formattedRecipe);
              changed = true;
            }
          }
        }
      });
      this.recipes = Array.from(recipeMap.values());
      try { localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(this.recipes)); } catch (err) {}
    }

    if (Array.isArray(pkg.categories) && pkg.categories.length > 0) {
      const catMap = new Map<string, HerbalCategory>();
      this.categories.forEach((c) => catMap.set(c.id, c));
      pkg.categories.forEach((newC) => {
        if (newC.id && newC.name) {
          catMap.set(newC.id, newC);
          changed = true;
        }
      });
      this.categories = Array.from(catMap.values());
      try { localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(this.categories)); } catch (err) {}
    }

    if (changed) {
      this.pushToServer();
      this.notify();
    }
  }

  // Generate URL with encoded data payload
  public getShareableDataUrl(): string {
    const pkg = this.exportDataPackage();
    try {
      const jsonStr = JSON.stringify(pkg);
      const encoded = btoa(unescape(encodeURIComponent(jsonStr)));
      const baseUrl = window.location.origin + window.location.pathname;
      return `${baseUrl}?d=${encoded}`;
    } catch (e) {
      console.warn('Failed to encode shareable URL data:', e);
      return window.location.origin || window.location.href;
    }
  }

  private async syncWithServer() {
    try {
      const res = await fetch('/api/store');
      if (res.ok) {
        const result = await res.json();
        if (result.success && result.data) {
          const serverRecipes: HerbalRecipe[] = result.data.recipes || [];
          const serverCategories: HerbalCategory[] = result.data.categories || [];
          const serverDeletedIds: string[] = result.data.deletedRecipeIds || [];

          // Merge server deleted IDs into local deleted set
          let deletedChanged = false;
          serverDeletedIds.forEach((id) => {
            if (!this.deletedRecipeIds.has(id)) {
              this.deletedRecipeIds.add(id);
              deletedChanged = true;
            }
          });
          if (deletedChanged) {
            this.saveDeletedRecipeIds();
          }

          // Filter local recipes by deleted IDs
          this.recipes = this.recipes.filter((r) => !this.deletedRecipeIds.has(r.id));

          let hasLocalNewerItems = false;

          // Merge Recipes ignoring deleted IDs
          const recipeMap = new Map<string, HerbalRecipe>();
          serverRecipes.forEach((r) => {
            if (!this.deletedRecipeIds.has(r.id)) {
              recipeMap.set(r.id, r);
            }
          });

          this.recipes.forEach((localR) => {
            if (this.deletedRecipeIds.has(localR.id)) return;
            const serverR = recipeMap.get(localR.id);
            if (!serverR) {
              recipeMap.set(localR.id, localR);
              hasLocalNewerItems = true;
            } else {
              const localTime = new Date(localR.updated_at || localR.created_at || 0).getTime();
              const serverTime = new Date(serverR.updated_at || serverR.created_at || 0).getTime();
              if (localTime > serverTime) {
                recipeMap.set(localR.id, localR);
                hasLocalNewerItems = true;
              }
            }
          });

          const mergedRecipes = Array.from(recipeMap.values())
            .filter((r) => !this.deletedRecipeIds.has(r.id))
            .map((r) => {
              // Strictly preserve user images if present
              if (r.images && r.images.length > 0) {
                return r;
              }
              const accurateUrl = getHerbImageByContext(r.recipe_name, r.category_id, r.ingredients, r.short_description, r.id);
              return {
                ...r,
                images: [
                  {
                    id: `img-${r.id}`,
                    url: accurateUrl,
                    storage_path: `herbal_recipes/${r.id}.jpg`,
                    filename: `${r.recipe_name}.jpg`,
                    category: 'cover' as const,
                    is_cover: true,
                    uploaded_at: new Date().toISOString(),
                    uploaded_by: 'system'
                  }
                ]
              };
            });
          let recipesUpdated = false;
          if (JSON.stringify(mergedRecipes) !== JSON.stringify(this.recipes)) {
            this.recipes = mergedRecipes;
            try { localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(this.recipes)); } catch (err) {}
            recipesUpdated = true;
          }

          // Merge Categories
          const catMap = new Map<string, HerbalCategory>();
          serverCategories.forEach((c) => catMap.set(c.id, c));
          this.categories.forEach((localC) => {
            if (!catMap.has(localC.id)) {
              catMap.set(localC.id, localC);
              hasLocalNewerItems = true;
            }
          });

          const mergedCategories = Array.from(catMap.values());
          let categoriesUpdated = false;
          if (JSON.stringify(mergedCategories) !== JSON.stringify(this.categories)) {
            this.categories = mergedCategories;
            try { localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(this.categories)); } catch (err) {}
            categoriesUpdated = true;
          }

          if (recipesUpdated || categoriesUpdated || deletedChanged) {
            this.notify();
          }

          if (hasLocalNewerItems) {
            this.pushToServer();
          }
        }
      }
    } catch (e) {
      console.warn('Could not fetch central data from server:', e);
    }
  }

  private async pushToServer() {
    try {
      await fetch('/api/store', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipes: this.recipes.filter((r) => !this.deletedRecipeIds.has(r.id)),
          categories: this.categories,
          users: this.users,
          deletedRecipeIds: Array.from(this.deletedRecipeIds)
        })
      });
    } catch (e) {
      console.warn('Could not save data to central server:', e);
    }
  }

  private saveDeletedRecipeIds() {
    try {
      localStorage.setItem(STORAGE_KEYS.DELETED_RECIPES, JSON.stringify(Array.from(this.deletedRecipeIds)));
    } catch (e) {
      console.warn('LocalStorage save deleted recipes failed:', e);
    }
  }

  private loadInitialData() {
    try {
      const savedDeleted = localStorage.getItem(STORAGE_KEYS.DELETED_RECIPES);
      if (savedDeleted) {
        try {
          const arr = JSON.parse(savedDeleted);
          if (Array.isArray(arr)) {
            this.deletedRecipeIds = new Set(arr);
          }
        } catch (e) {}
      }

      const savedRecipes = localStorage.getItem(STORAGE_KEYS.RECIPES);
      if (savedRecipes) {
        const parsed = (JSON.parse(savedRecipes) as HerbalRecipe[]).filter((r) => !this.deletedRecipeIds.has(r.id));
        const initialMap = new Map(INITIAL_RECIPES.map((r) => [r.id, r]));
        this.recipes = parsed.map((r) => {
          if (r.images && r.images.length > 0) {
            return r;
          }
          const accurateUrl = getHerbImageByContext(r.recipe_name, r.category_id, r.ingredients, r.short_description, r.id);
          return {
            ...r,
            images: [
              {
                id: `img-${r.id}`,
                url: accurateUrl,
                storage_path: `herbal_recipes/${r.id}.jpg`,
                filename: `${r.recipe_name}.jpg`,
                category: 'cover' as const,
                is_cover: true,
                uploaded_at: new Date().toISOString(),
                uploaded_by: 'system'
              }
            ]
          };
        });
        this.saveRecipes();
      } else {
        this.recipes = INITIAL_RECIPES.filter((r) => !this.deletedRecipeIds.has(r.id));
        this.saveRecipes();
      }

      const savedCategories = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (savedCategories) {
        this.categories = JSON.parse(savedCategories);
      } else {
        this.categories = DEFAULT_CATEGORIES;
        this.saveCategories();
      }

      const savedRevisions = localStorage.getItem(STORAGE_KEYS.REVISIONS);
      if (savedRevisions) {
        this.revisions = JSON.parse(savedRevisions);
      } else {
        this.revisions = INITIAL_REVISIONS;
        this.saveRevisions();
      }

      const savedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
      if (savedUsers) {
        this.users = JSON.parse(savedUsers);
        // Ensure default admin name and passwords are set
        const adminIndex = this.users.findIndex((u) => u.uid === 'usr-admin-1');
        if (adminIndex !== -1) {
          this.users[adminIndex].display_name = 'Phra Jensin (พระเจนศิลป์)';
          this.users[adminIndex].email = 'jensin0625565615@gmail.com';
        }
        this.users.forEach((u) => {
          if (!u.password) u.password = 'admin1234';
        });
      } else {
        this.users = DEFAULT_USERS;
        this.saveUsers();
      }

      const savedCurrentUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (savedCurrentUser) {
        this.currentUser = JSON.parse(savedCurrentUser);
        if (this.currentUser.uid === 'usr-admin-1') {
          this.currentUser.display_name = 'Phra Jensin (พระเจนศิลป์)';
          this.currentUser.email = 'jensin0625565615@gmail.com';
        }
      } else {
        this.currentUser = DEFAULT_USERS[0];
      }

      const savedOcrHistory = localStorage.getItem(STORAGE_KEYS.OCR_HISTORY);
      if (savedOcrHistory) {
        this.ocrHistory = JSON.parse(savedOcrHistory);
      }
    } catch (e) {
      console.error('Failed to load local storage data:', e);
      this.recipes = INITIAL_RECIPES;
      this.categories = DEFAULT_CATEGORIES;
      this.revisions = INITIAL_REVISIONS;
      this.users = DEFAULT_USERS;
      this.currentUser = DEFAULT_USERS[0];
    }
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  // Persistence Helpers
  private saveRecipes() {
    try {
      localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(this.recipes));
    } catch (e) {
      console.warn('LocalStorage save failed (quota or restricted):', e);
    }
    this.pushToServer();
  }

  private saveCategories() {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(this.categories));
    } catch (e) {
      console.warn('LocalStorage save categories failed:', e);
    }
    this.pushToServer();
  }

  private saveRevisions() {
    try {
      localStorage.setItem(STORAGE_KEYS.REVISIONS, JSON.stringify(this.revisions));
    } catch (e) {
      console.warn('LocalStorage save revisions failed:', e);
    }
  }

  private saveUsers() {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(this.users));
    } catch (e) {
      console.warn('LocalStorage save users failed:', e);
    }
    this.pushToServer();
  }

  private saveCurrentUser() {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(this.currentUser));
    } catch (e) {
      console.warn('LocalStorage save currentUser failed:', e);
    }
  }

  // Getters
  public getRecipes(includeAllStatus = false): HerbalRecipe[] {
    if (includeAllStatus) {
      return [...this.recipes];
    }
    // Public sees all non-archived active recipes
    return this.recipes.filter((r) => r.status !== 'archived');
  }

  public getRecipeById(id: string): HerbalRecipe | undefined {
    return this.recipes.find((r) => r.id === id);
  }

  public getCategories(): HerbalCategory[] {
    // calculate actual recipe count for each category
    return this.categories.map((cat) => ({
      ...cat,
      recipe_count: this.recipes.filter((r) => r.category_id === cat.id && r.status !== 'archived').length
    }));
  }

  public getRevisions(): RecipeRevision[] {
    return [...this.revisions].sort(
      (a, b) => new Date(b.changed_at).getTime() - new Date(a.changed_at).getTime()
    );
  }

  public getOcrHistory(): OcrHistoryRecord[] {
    return [...this.ocrHistory];
  }

  public addOcrHistoryRecord(record: Omit<OcrHistoryRecord, 'id' | 'processed_at' | 'processed_by'>): OcrHistoryRecord {
    const newRecord: OcrHistoryRecord = {
      ...record,
      id: `ocr-${Date.now()}`,
      processed_at: new Date().toISOString(),
      processed_by: this.currentUser.display_name
    };
    this.ocrHistory.unshift(newRecord);
    localStorage.setItem(STORAGE_KEYS.OCR_HISTORY, JSON.stringify(this.ocrHistory));
    this.notify();
    return newRecord;
  }

  public getUsers(): UserProfile[] {
    return [...this.users];
  }

  public getCurrentUser(): UserProfile {
    return this.currentUser;
  }

  // Auth / Role switcher
  public setCurrentUser(user: UserProfile) {
    this.currentUser = user;
    this.saveCurrentUser();
    this.notify();
  }

  public setPublicUser() {
    this.currentUser = {
      uid: 'guest-public',
      email: '',
      display_name: 'ประชาชนทั่วไป (Guest User)',
      role: 'public_user'
    };
    this.saveCurrentUser();
    this.notify();
  }

  // CRUD Operations - Recipes
  public addRecipe(recipeData: Omit<HerbalRecipe, 'id' | 'created_at' | 'updated_at' | 'created_by' | 'updated_by'>): HerbalRecipe {
    const newId = `rec-${Date.now()}`;
    const timestamp = new Date().toISOString();

    const newRecipe: HerbalRecipe = {
      ...recipeData,
      id: newId,
      created_at: timestamp,
      updated_at: timestamp,
      created_by: this.currentUser.display_name,
      updated_by: this.currentUser.display_name
    };

    this.recipes.unshift(newRecipe);
    this.saveRecipes();

    // Log revision
    this.logRevision({
      recipe_id: newId,
      recipe_name: newRecipe.recipe_name,
      action: 'create',
      previous_data: null,
      new_data: newRecipe
    });

    this.notify();
    return newRecipe;
  }

  public updateRecipe(id: string, updates: Partial<HerbalRecipe>): HerbalRecipe {
    const index = this.recipes.findIndex((r) => r.id === id);
    if (index === -1) {
      throw new Error('ไม่พบตำรับยาที่ต้องการแก้ไข');
    }

    const previousRecipe = { ...this.recipes[index] };
    const timestamp = new Date().toISOString();

    const updatedRecipe: HerbalRecipe = {
      ...previousRecipe,
      ...updates,
      updated_at: timestamp,
      updated_by: this.currentUser.display_name
    };

    this.recipes[index] = updatedRecipe;
    this.saveRecipes();

    // Log revision
    this.logRevision({
      recipe_id: id,
      recipe_name: updatedRecipe.recipe_name,
      action: 'update',
      previous_data: previousRecipe,
      new_data: updatedRecipe
    });

    this.notify();
    return updatedRecipe;
  }

  public changeRecipeStatus(id: string, newStatus: RecipeStatus): HerbalRecipe {
    const recipe = this.getRecipeById(id);
    if (!recipe) {
      throw new Error('ไม่พบตำรับยาที่ต้องการเปลี่ยนสถานะ');
    }

    let actionName: 'publish' | 'archive' | 'unpublish' | 'update' = 'update';
    if (newStatus === 'published') actionName = 'publish';
    else if (newStatus === 'archived') actionName = 'archive';
    else if (newStatus === 'draft') actionName = 'unpublish';

    const previousRecipe = { ...recipe };
    const timestamp = new Date().toISOString();

    recipe.status = newStatus;
    recipe.updated_at = timestamp;
    recipe.updated_by = this.currentUser.display_name;

    this.saveRecipes();

    this.logRevision({
      recipe_id: id,
      recipe_name: recipe.recipe_name,
      action: actionName,
      previous_data: previousRecipe,
      new_data: recipe
    });

    this.notify();
    return recipe;
  }

  public deleteRecipe(id: string): void {
    const recipe = this.getRecipeById(id);
    this.deletedRecipeIds.add(id);
    this.saveDeletedRecipeIds();

    this.recipes = this.recipes.filter((r) => r.id !== id);
    this.saveRecipes();

    if (recipe) {
      this.logRevision({
        recipe_id: id,
        recipe_name: recipe.recipe_name,
        action: 'delete',
        previous_data: recipe,
        new_data: null
      });
    }

    // Send direct DELETE request to server API as well
    fetch(`/api/store/recipe/${id}`, { method: 'DELETE' }).catch((err) => {
      console.warn('Server DELETE request failed:', err);
    });

    this.notify();
  }

  // Category CRUD
  public addCategory(name: string, description?: string, icon?: string): HerbalCategory {
    const newId = `cat-${Date.now()}`;
    const newCat: HerbalCategory = {
      id: newId,
      name: name.trim(),
      description: description?.trim(),
      icon: icon || 'Folder'
    };
    this.categories.push(newCat);
    this.saveCategories();
    this.notify();
    return newCat;
  }

  public updateCategory(id: string, name: string, description?: string, icon?: string): HerbalCategory {
    const cat = this.categories.find((c) => c.id === id);
    if (!cat) throw new Error('ไม่พบหมวดหมู่');
    cat.name = name.trim();
    if (description !== undefined) cat.description = description.trim();
    if (icon) cat.icon = icon;
    this.saveCategories();
    this.notify();
    return cat;
  }

  public deleteCategory(id: string): void {
    // Check if recipes are using this category
    const count = this.recipes.filter((r) => r.category_id === id).length;
    if (count > 0) {
      throw new Error(`ไม่สามารถลบได้ เนื่องจากมีตำรับยาใช้งานหมวดหมู่นี้อยู่ ${count} รายการ`);
    }
    this.categories = this.categories.filter((c) => c.id !== id);
    this.saveCategories();
    this.notify();
  }

  // Revision Logging
  private logRevision(data: {
    recipe_id: string;
    recipe_name: string;
    action: 'create' | 'update' | 'delete' | 'publish' | 'archive' | 'unpublish';
    previous_data: Partial<HerbalRecipe> | null;
    new_data: Partial<HerbalRecipe> | null;
  }) {
    const rev: RecipeRevision = {
      id: `rev-${Date.now()}`,
      recipe_id: data.recipe_id,
      recipe_name: data.recipe_name,
      action: data.action,
      changed_by: this.currentUser.display_name,
      changed_by_email: this.currentUser.email,
      changed_at: new Date().toISOString(),
      previous_data: data.previous_data,
      new_data: data.new_data
    };
    this.revisions.unshift(rev);
    this.saveRevisions();
  }

  // Admin Users
  public addUser(email: string, displayName: string, role: AdminRole, password?: string): UserProfile {
    const newU: UserProfile = {
      uid: `usr-${Date.now()}`,
      email: email.trim(),
      display_name: displayName.trim(),
      role: role,
      password: password?.trim() || 'admin1234'
    };
    this.users.push(newU);
    this.saveUsers();
    this.notify();
    return newU;
  }

  public updateUserRole(uid: string, role: AdminRole): void {
    const u = this.users.find((user) => user.uid === uid);
    if (u) {
      u.role = role;
      this.saveUsers();
      if (this.currentUser.uid === uid) {
        this.currentUser.role = role;
        this.saveCurrentUser();
      }
      this.notify();
    }
  }

  public updateUserPassword(uid: string, newPassword: string): void {
    const u = this.users.find((user) => user.uid === uid);
    if (u) {
      u.password = newPassword.trim();
      this.saveUsers();
      if (this.currentUser.uid === uid) {
        this.currentUser.password = newPassword.trim();
        this.saveCurrentUser();
      }
      this.notify();
    }
  }

  public deleteUser(uid: string): void {
    this.users = this.users.filter((u) => u.uid !== uid);
    this.saveUsers();
    this.notify();
  }

  // Reset to default sample dataset
  public resetToDefaultData() {
    this.recipes = INITIAL_RECIPES;
    this.categories = DEFAULT_CATEGORIES;
    this.revisions = INITIAL_REVISIONS;
    this.users = DEFAULT_USERS;
    this.currentUser = DEFAULT_USERS[0];
    this.saveRecipes();
    this.saveCategories();
    this.saveRevisions();
    this.saveUsers();
    this.saveCurrentUser();
    this.notify();
  }
}

export const store = new HerbalDataStore();
