import React, { useState, useMemo } from 'react';
import { HerbalCategory, HerbalRecipe, RecipeStatus } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import {
  Search,
  Filter,
  Grid,
  List,
  ArrowUpDown,
  BookOpen,
  Tag,
  RotateCcw,
  AlertCircle,
  Plus
} from 'lucide-react';

interface RecipesPageProps {
  recipes: HerbalRecipe[];
  categories: HerbalCategory[];
  onSelectRecipe: (recipe: HerbalRecipe) => void;
  initialCategory?: string;
  initialSearch?: string;
  userRole: string;
  onOpenCreateModal?: () => void;
}

export const RecipesPage: React.FC<RecipesPageProps> = ({
  recipes,
  categories,
  onSelectRecipe,
  initialCategory = 'all',
  initialSearch = '',
  userRole,
  onOpenCreateModal
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'name_asc' | 'name_desc'>('latest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter & Search Logic
  const filteredRecipes = useMemo(() => {
    return recipes.filter((r) => {
      // Role-based visibility
      if (userRole === 'public_user') {
        if (r.status === 'archived') return false;
      } else if (selectedStatus !== 'all') {
        if (r.status !== selectedStatus) return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && r.category_id !== selectedCategory) {
        return false;
      }

      // Search Query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const nameMatch = r.recipe_name.toLowerCase().includes(query);
        const descMatch = r.short_description.toLowerCase().includes(query);
        const benefitMatch = r.benefits.some((b) => b.toLowerCase().includes(query));
        const ingredientMatch = r.ingredients.some((ing) =>
          ing.herb_name.toLowerCase().includes(query)
        );

        if (!nameMatch && !descMatch && !benefitMatch && !ingredientMatch) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'latest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      } else if (sortBy === 'name_asc') {
        return a.recipe_name.localeCompare(b.recipe_name, 'th');
      } else {
        return b.recipe_name.localeCompare(a.recipe_name, 'th');
      }
    });
  }, [recipes, userRole, selectedCategory, selectedStatus, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedStatus(userRole === 'public_user' ? 'published' : 'all');
    setSortBy('latest');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-[#2E7D32] text-white p-6 sm:p-8 rounded-3xl shadow-md border border-emerald-800 space-y-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C8A951]">
            <BookOpen className="w-4 h-4" />
            <span>ฐานข้อมูลตำรับยาสมุนไพรไทย</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            ค้นหาตำรับยาสมุนไพรไทย
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm">
            ระบบค้นหาความรู้ตำรับยาสมุนไพรไทยตามหมวดหมู่ สรรพคุณ หรือส่วนผสมสมุนไพร เพื่อการเรียนรู้และนำไปใช้อย่างปลอดภัย
          </p>
        </div>

        {onOpenCreateModal && (
          <button
            onClick={onOpenCreateModal}
            className="px-5 py-3 bg-[#C8A951] hover:bg-amber-400 text-stone-900 font-extrabold text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer active:scale-95"
          >
            <Plus className="w-5 h-5 text-stone-900" />
            <span>+ เพิ่มตำรับยาใหม่</span>
          </button>
        )}
      </div>

      {/* Filter and Control Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        
        {/* Search Bar Input */}
        <div className="relative">
          <input
            type="text"
            placeholder="ค้นหาชื่อตำรับ, สรรพคุณ, หรือส่วนผสมสมุนไพร..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-11 pr-10 py-3 text-sm focus:ring-2 focus:ring-[#2E7D32] focus:outline-hidden"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 text-xs bg-slate-200 hover:bg-slate-300 px-2 py-0.5 rounded-full"
            >
              ล้าง
            </button>
          )}
        </div>

        {/* Filter Toolbar Rows */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-2 border-t border-slate-100">
          
          {/* Left Category Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#2E7D32] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              ทั้งหมด
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#2E7D32] text-white font-bold shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Right Controls (Sort, Status, View mode) */}
          <div className="flex items-center gap-2.5 shrink-0 justify-between md:justify-end">
            
            {/* Status filter for Admin / Editors */}
            {userRole !== 'public_user' && (
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-slate-100 border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-[#2E7D32]"
              >
                <option value="all">ทุกสถานะ</option>
                <option value="published">เผยแพร่แล้ว</option>
                <option value="pending_review">รอตรวจสอบ</option>
                <option value="draft">แบบร่าง</option>
                <option value="archived">เก็บถาวร</option>
              </select>
            )}

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-100 border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-[#2E7D32]"
            >
              <option value="latest">เรียงตาม: ล่าสุด</option>
              <option value="name_asc">เรียงตาม: ชื่อ ก-ฮ</option>
              <option value="name_desc">เรียงตาม: ชื่อ ฮ-ก</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white text-[#2E7D32] shadow-xs' : 'text-slate-400'
                }`}
                title="มุมมองการ์ด"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-[#2E7D32] shadow-xs' : 'text-slate-400'
                }`}
                title="มุมมองรายการ"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Meta Header */}
      <div className="flex items-center justify-between text-xs text-slate-600 px-1">
        <span>
          พบตำรับยาสมุนไพร <strong className="text-[#2E7D32] font-bold">{filteredRecipes.length}</strong> รายการ
        </span>
        {(searchQuery || selectedCategory !== 'all' || selectedStatus !== 'published') && (
          <button
            onClick={handleResetFilters}
            className="text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ล้างตัวกรอง</span>
          </button>
        )}
      </div>

      {/* Recipes Listing Grid / List */}
      {filteredRecipes.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <AlertCircle className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-base">ไม่พบตำรับยาสมุนไพรที่ตรงกับเงื่อนไข</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่นๆ เพิ่มเติม
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-[#2E7D32] text-white text-xs font-bold rounded-xl shadow-xs"
          >
            แสดงตำรับยาทั้งหมด
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              categories={categories}
              onSelect={onSelectRecipe}
              showStatusBadge={userRole !== 'public_user'}
            />
          ))}
        </div>
      ) : (
        /* List View Mode */
        <div className="space-y-3">
          {filteredRecipes.map((recipe) => {
            const cat = categories.find((c) => c.id === recipe.category_id);
            return (
              <div
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className="bg-white rounded-2xl border border-slate-200/80 hover:border-[#2E7D32] p-4 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-100 text-[#2E7D32] text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {cat ? cat.name : 'ทั่วไป'}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base hover:text-[#2E7D32]">
                      {recipe.recipe_name}
                    </h3>
                  </div>
                  <p className="text-slate-600 text-xs line-clamp-1">{recipe.short_description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0 text-xs text-slate-500">
                  <span className="bg-slate-100 px-2.5 py-1 rounded-lg">
                    {recipe.ingredients.length} ส่วนผสม
                  </span>
                  <button className="px-3 py-1.5 bg-[#2E7D32] text-white font-bold rounded-xl text-xs">
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
