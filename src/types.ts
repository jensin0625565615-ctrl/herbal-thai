/**
 * Thai Herbal Knowledge Center Types
 */

export type RecipeStatus = 'draft' | 'pending_review' | 'published' | 'archived';

export interface Ingredient {
  herb_name: string;
  quantity: string;
  unit: string;
  note?: string;
}

export type SpecialGroup =
  | 'เด็ก'
  | 'ผู้สูงอายุ'
  | 'หญิงตั้งครรภ์'
  | 'หญิงให้นมบุตร'
  | 'ผู้มีโรคประจำตัว'
  | 'ผู้แพ้สมุนไพร'
  | 'ผู้ใช้ยาประจำ'
  | 'อื่นๆ';

export type SourceType =
  | 'ตำรา'
  | 'งานวิจัย'
  | 'หน่วยงานราชการ'
  | 'ภูมิปัญญาท้องถิ่น'
  | 'ผู้เชี่ยวชาญ'
  | 'แหล่งข้อมูลอื่น';

export type ImageCategory = 'cover' | 'herb' | 'ingredients' | 'preparation' | 'document' | 'other';

export interface RecipeImage {
  id: string;
  url: string;
  storage_path?: string;
  filename?: string;
  category: ImageCategory;
  is_cover: boolean;
  uploaded_at: string;
  uploaded_by?: string;
}

export interface HerbalRecipe {
  id: string;
  recipe_name: string;
  short_description: string;
  category_id: string;
  ingredients: Ingredient[];
  preparation_method: string;
  dosage: string;
  benefits: string[];
  contraindications?: string[];
  warnings?: string[];
  drug_interactions?: string;
  special_groups?: SpecialGroup[];
  source_type?: SourceType[];
  source_name?: string;
  source_url?: string;
  source_note?: string;
  images?: (RecipeImage | string)[];
  status: RecipeStatus;
  created_at: string; // ISO date string or timestamp
  updated_at: string;
  created_by: string;
  updated_by: string;
  is_verified_sample?: boolean; // Flag to indicate official/verified sample vs unverified draft
}

export interface OcrHistoryRecord {
  id: string;
  recipe_id?: string;
  source_file: string;
  ocr_text: string;
  confidence: number;
  processed_at: string;
  processed_by: string;
  confirmed_by?: string;
  confirmed_at?: string;
  metadata?: {
    ocr_engine: string;
    ocr_timestamp: string;
    average_confidence: number;
    source_filename: string;
  };
}

export interface HerbalCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  recipe_count?: number;
}

export type AdminRole = 'super_admin' | 'editor' | 'reviewer' | 'public_user';

export interface UserProfile {
  uid: string;
  email: string;
  display_name: string;
  role: AdminRole;
  avatar_url?: string;
  password?: string;
}

export interface RecipeRevision {
  id: string;
  recipe_id: string;
  recipe_name: string;
  action: 'create' | 'update' | 'delete' | 'publish' | 'archive' | 'unpublish';
  changed_by: string;
  changed_by_email?: string;
  changed_at: string;
  previous_data?: Partial<HerbalRecipe> | null;
  new_data?: Partial<HerbalRecipe> | null;
}

export interface SearchFilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedStatus: RecipeStatus | 'all';
  sortBy: 'latest' | 'name_asc' | 'name_desc';
}

export interface QuickStats {
  totalRecipes: number;
  publishedCount: number;
  pendingReviewCount: number;
  draftCount: number;
  archivedCount: number;
  totalCategories: number;
}
