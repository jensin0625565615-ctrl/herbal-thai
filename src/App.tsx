import React, { useState, useEffect } from 'react';
import { store } from './services/store';
import { HerbalCategory, HerbalRecipe, RecipeRevision, UserProfile, RecipeStatus } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RecipesPage } from './pages/RecipesPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { RecipeDetailModal } from './components/RecipeDetailModal';
import { RecipeFormModal } from './components/RecipeFormModal';
import { AuthModal } from './components/AuthModal';
import { CategoryManagerModal } from './components/CategoryManagerModal';
import { UserManagerModal } from './components/UserManagerModal';
import { RevisionHistoryModal } from './components/RevisionHistoryModal';
import { CheckCircle2, X } from 'lucide-react';

export function App() {
  // Application Data State
  const [recipes, setRecipes] = useState<HerbalRecipe[]>(store.getRecipes(true));
  const [categories, setCategories] = useState<HerbalCategory[]>(store.getCategories());
  const [currentUser, setCurrentUser] = useState<UserProfile>(store.getCurrentUser());
  const [users, setUsers] = useState<UserProfile[]>(store.getUsers());
  const [revisions, setRevisions] = useState<RecipeRevision[]>(store.getRevisions());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Navigation & Page State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState<string>('');

  // Modals Control State
  const [selectedRecipe, setSelectedRecipe] = useState<HerbalRecipe | null>(null);
  const [showRecipeForm, setShowRecipeForm] = useState<boolean>(false);
  const [editingRecipe, setEditingRecipe] = useState<HerbalRecipe | null>(null);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showCategoriesModal, setShowCategoriesModal] = useState<boolean>(false);
  const [showUsersModal, setShowUsersModal] = useState<boolean>(false);
  const [showRevisionsModal, setShowRevisionsModal] = useState<boolean>(false);

  // Subscribe to store updates
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setRecipes(store.getRecipes(true));
      setCategories(store.getCategories());
      setCurrentUser(store.getCurrentUser());
      setUsers(store.getUsers());
      setRevisions(store.getRevisions());
    });
    return unsubscribe;
  }, []);

  // Handle URL hash & query param deep links (e.g. ?recipe=rec-xxx or #recipe-rec-xxx)
  useEffect(() => {
    const handleUrlHashAndQuery = () => {
      const hash = window.location.hash;
      const searchParams = new URLSearchParams(window.location.search);
      const recipeIdFromQuery = searchParams.get('recipe') || searchParams.get('r');
      let recipeIdFromHash = '';
      if (hash.startsWith('#recipe-')) {
        recipeIdFromHash = hash.replace('#recipe-', '');
      } else if (hash.startsWith('#rec-')) {
        recipeIdFromHash = hash.replace('#', '');
      }

      const targetId = recipeIdFromQuery || recipeIdFromHash;
      if (targetId) {
        const found = store.getRecipeById(targetId) || recipes.find((r) => r.id === targetId);
        if (found) {
          setSelectedRecipe(found);
        }
      }
    };

    handleUrlHashAndQuery();
    window.addEventListener('hashchange', handleUrlHashAndQuery);
    return () => window.removeEventListener('hashchange', handleUrlHashAndQuery);
  }, [recipes]);

  // Sync selectedRecipe with URL hash
  const handleSelectRecipe = (recipe: HerbalRecipe | null) => {
    setSelectedRecipe(recipe);
    if (recipe) {
      window.location.hash = `recipe-${recipe.id}`;
    } else {
      if (window.location.hash.startsWith('#recipe-') || window.location.hash.startsWith('#rec-')) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  };

  // Navigation handlers
  const handleNavigate = (tab: string, categoryId?: string) => {
    setActiveTab(tab);
    if (categoryId) {
      setSelectedCategoryFilter(categoryId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (query: string) => {
    setSearchFilter(query);
  };

  // Recipe Form Actions (Admin only)
  const handleOpenCreateModal = () => {
    if (currentUser.role === 'public_user') {
      setShowAuthModal(true);
      return;
    }
    setEditingRecipe(null);
    setShowRecipeForm(true);
  };

  const handleOpenEditModal = (recipe: HerbalRecipe) => {
    if (currentUser.role === 'public_user') {
      setShowAuthModal(true);
      return;
    }
    setEditingRecipe(recipe);
    setSelectedRecipe(null);
    setShowRecipeForm(true);
  };

  const handleSaveRecipe = (recipePayload: any) => {
    if (recipePayload.new_category_name) {
      const existing = store
        .getCategories()
        .find((c) => c.name.trim().toLowerCase() === recipePayload.new_category_name.trim().toLowerCase());
      if (existing) {
        recipePayload.category_id = existing.id;
      } else {
        const newCat = store.addCategory(recipePayload.new_category_name);
        recipePayload.category_id = newCat.id;
      }
      delete recipePayload.new_category_name;
    }

    let saved: HerbalRecipe;
    if (editingRecipe) {
      saved = store.updateRecipe(editingRecipe.id, recipePayload);
      setToastMessage(`แก้ไขข้อมูลตำรับยา "${saved.recipe_name}" สำเร็จแล้ว`);
    } else {
      saved = store.addRecipe(recipePayload);
      setToastMessage(`บันทึกตำรับยาใหม่ "${saved.recipe_name}" สำเร็จแล้ว`);
    }
    setShowRecipeForm(false);
    setEditingRecipe(null);
    setSelectedRecipe(saved);

    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  const handleChangeStatus = (recipeId: string, newStatus: RecipeStatus) => {
    store.changeRecipeStatus(recipeId, newStatus);
  };

  const handleDeleteRecipe = (recipeId: string) => {
    const target = recipes.find((r) => r.id === recipeId);
    store.deleteRecipe(recipeId);
    if (selectedRecipe?.id === recipeId) {
      setSelectedRecipe(null);
    }
    setToastMessage(`ลบข้อมูลตำรับยา "${target?.recipe_name || ''}" เรียบร้อยแล้ว`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Auth / Role switcher actions
  const handleSelectUser = (user: UserProfile) => {
    store.setCurrentUser(user);
  };

  const handleSelectPublic = () => {
    store.setPublicUser();
  };

  // Category Manager Actions
  const handleAddCategory = (name: string, description?: string) => {
    store.addCategory(name, description);
  };

  const handleUpdateCategory = (id: string, name: string, description?: string) => {
    store.updateCategory(id, name, description);
  };

  const handleDeleteCategory = (id: string) => {
    store.deleteCategory(id);
  };

  // User Manager Actions
  const handleAddUser = (email: string, displayName: string, role: any, password?: string) => {
    store.addUser(email, displayName, role, password);
  };

  const handleUpdateUserRole = (uid: string, role: any) => {
    store.updateUserRole(uid, role);
  };

  const handleUpdateUserPassword = (uid: string, newPassword: string) => {
    store.updateUserPassword(uid, newPassword);
  };

  const handleDeleteUser = (uid: string) => {
    store.deleteUser(uid);
  };

  return (
    <div className="min-h-screen bg-[#F7F5EA] text-slate-800 flex flex-col font-sans selection:bg-[#2E7D32] selection:text-white relative">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-[#2E7D32] text-white px-5 py-3 rounded-2xl shadow-2xl border border-emerald-600 flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#C8A951] shrink-0" />
          <span className="text-xs sm:text-sm font-bold">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 hover:bg-emerald-800 rounded-lg text-emerald-100 transition-colors ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onOpenAuthModal={() => setShowAuthModal(true)}
        onOpenCreateModal={handleOpenCreateModal}
      />

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'home' && (
          <HomePage
            recipes={recipes}
            categories={categories}
            onSelectRecipe={(r) => handleSelectRecipe(r)}
            onNavigate={handleNavigate}
            onSearch={handleSearch}
          />
        )}

        {activeTab === 'recipes' && (
          <RecipesPage
            recipes={recipes}
            categories={categories}
            onSelectRecipe={(r) => handleSelectRecipe(r)}
            initialCategory={selectedCategoryFilter}
            initialSearch={searchFilter}
            userRole={currentUser.role}
            onOpenCreateModal={handleOpenCreateModal}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesPage
            categories={categories}
            onSelectCategory={(catId) => handleNavigate('recipes', catId)}
          />
        )}

        {activeTab === 'about' && <AboutPage />}

        {activeTab === 'admin' && (
          <AdminDashboardPage
            recipes={recipes}
            categories={categories}
            currentUser={currentUser}
            users={users}
            revisions={revisions}
            onSelectRecipe={(r) => handleSelectRecipe(r)}
            onOpenCreateModal={handleOpenCreateModal}
            onEditRecipe={handleOpenEditModal}
            onChangeStatus={handleChangeStatus}
            onDeleteRecipe={handleDeleteRecipe}
            onOpenCategoriesModal={() => setShowCategoriesModal(true)}
            onOpenRevisionsModal={() => setShowRevisionsModal(true)}
            onOpenUsersModal={() => setShowUsersModal(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* MODALS */}
      {/* 1. Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          categories={categories}
          onClose={() => handleSelectRecipe(null)}
          onEditRecipe={handleOpenEditModal}
          onDeleteRecipe={handleDeleteRecipe}
          onOpenAuthModal={() => setShowAuthModal(true)}
          canEdit={currentUser.role !== 'public_user'}
        />
      )}

      {/* 2. Recipe Create / Edit Modal */}
      {showRecipeForm && (
        <RecipeFormModal
          initialRecipe={editingRecipe}
          categories={categories}
          onClose={() => {
            setShowRecipeForm(false);
            setEditingRecipe(null);
          }}
          onSave={handleSaveRecipe}
          userRole={currentUser.role}
        />
      )}

      {/* 3. Auth Simulation Modal */}
      {showAuthModal && (
        <AuthModal
          currentUser={currentUser}
          users={users}
          onSelectUser={handleSelectUser}
          onSelectPublic={handleSelectPublic}
          onClose={() => setShowAuthModal(false)}
        />
      )}

      {/* 4. Category Manager Modal */}
      {showCategoriesModal && (
        <CategoryManagerModal
          categories={categories}
          onClose={() => setShowCategoriesModal(false)}
          onAddCategory={handleAddCategory}
          onUpdateCategory={handleUpdateCategory}
          onDeleteCategory={handleDeleteCategory}
        />
      )}

      {/* 5. User Manager Modal */}
      {showUsersModal && (
        <UserManagerModal
          users={users}
          currentUser={currentUser}
          onClose={() => setShowUsersModal(false)}
          onAddUser={handleAddUser}
          onUpdateRole={handleUpdateUserRole}
          onUpdatePassword={handleUpdateUserPassword}
          onDeleteUser={handleDeleteUser}
        />
      )}

      {/* 6. Revision History Modal */}
      {showRevisionsModal && (
        <RevisionHistoryModal
          revisions={revisions}
          onClose={() => setShowRevisionsModal(false)}
        />
      )}
    </div>
  );
}

export default App;
