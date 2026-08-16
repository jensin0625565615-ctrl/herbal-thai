import React, { useState } from 'react';
import {
  HerbalCategory,
  HerbalRecipe,
  RecipeRevision,
  UserProfile,
  RecipeStatus
} from '../types';
import {
  LayoutDashboard,
  Plus,
  Layers,
  History,
  Users,
  CheckCircle,
  Clock,
  FileText,
  Archive,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Check,
  XCircle,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

interface AdminDashboardPageProps {
  recipes: HerbalRecipe[];
  categories: HerbalCategory[];
  currentUser: UserProfile;
  users: UserProfile[];
  revisions: RecipeRevision[];
  onSelectRecipe: (recipe: HerbalRecipe) => void;
  onOpenCreateModal: () => void;
  onEditRecipe: (recipe: HerbalRecipe) => void;
  onChangeStatus: (recipeId: string, newStatus: RecipeStatus) => void;
  onDeleteRecipe: (recipeId: string) => void;
  onOpenCategoriesModal: () => void;
  onOpenRevisionsModal: () => void;
  onOpenUsersModal: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  recipes,
  categories,
  currentUser,
  users,
  revisions,
  onSelectRecipe,
  onOpenCreateModal,
  onEditRecipe,
  onChangeStatus,
  onDeleteRecipe,
  onOpenCategoriesModal,
  onOpenRevisionsModal,
  onOpenUsersModal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Stats
  const totalCount = recipes.length;
  const publishedCount = recipes.filter((r) => r.status === 'published').length;
  const pendingCount = recipes.filter((r) => r.status === 'pending_review').length;
  const draftCount = recipes.filter((r) => r.status === 'draft').length;
  const archivedCount = recipes.filter((r) => r.status === 'archived').length;

  // Filtered Table Data
  const filteredRecipes = recipes.filter((r) => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && r.category_id !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = r.recipe_name.toLowerCase().includes(q);
      const matchDesc = r.short_description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }
    return true;
  });

  const getStatusBadge = (status: RecipeStatus) => {
    switch (status) {
      case 'published':
        return { label: 'เผยแพร่แล้ว', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'pending_review':
        return { label: 'รอตรวจสอบ', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'draft':
        return { label: 'แบบร่าง', bg: 'bg-slate-100 text-slate-700 border-slate-300' };
      case 'archived':
        return { label: 'เก็บถาวร', bg: 'bg-rose-100 text-rose-800 border-rose-300' };
      default:
        return { label: status, bg: 'bg-slate-100 text-slate-700 border-slate-300' };
    }
  };

  const [recipeToDelete, setRecipeToDelete] = useState<HerbalRecipe | null>(null);

  const handleDeleteConfirm = (recipe: HerbalRecipe) => {
    setRecipeToDelete(recipe);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Bar */}
      <div className="bg-[#2E7D32] text-white p-6 sm:p-8 rounded-3xl shadow-md border border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C8A951]">
            <LayoutDashboard className="w-4 h-4" />
            <span>ระบบบริหารจัดการข้อมูล (Admin Management Dashboard)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            แผงควบคุมระบบคลังตำรับยา
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm">
            ต้อนรับผู้ใช้งาน: <strong>{currentUser.display_name}</strong> ({currentUser.role})
          </p>
        </div>

        {/* Quick Action Button */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenCreateModal}
            className="px-4 py-2.5 bg-[#C8A951] hover:bg-amber-500 text-[#263238] font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่มตำรับยาใหม่</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-slate-500">ตำรับยาทั้งหมด</span>
          <div className="text-2xl font-bold text-slate-900">{totalCount}</div>
        </div>

        <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-emerald-800">เผยแพร่แล้ว</span>
          <div className="text-2xl font-bold text-emerald-900">{publishedCount}</div>
        </div>

        <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-amber-800">รอตรวจสอบ</span>
          <div className="text-2xl font-bold text-amber-900">{pendingCount}</div>
        </div>

        <div className="bg-slate-100/80 p-4 rounded-2xl border border-slate-300 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-700">แบบร่าง</span>
          <div className="text-2xl font-bold text-slate-900">{draftCount}</div>
        </div>

        <div className="bg-rose-50/80 p-4 rounded-2xl border border-rose-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-rose-800">เก็บถาวร</span>
          <div className="text-2xl font-bold text-rose-900">{archivedCount}</div>
        </div>

        <div className="bg-emerald-900 text-white p-4 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-medium text-emerald-200">จำนวนหมวดหมู่</span>
          <div className="text-2xl font-bold text-[#C8A951]">{categories.length}</div>
        </div>
      </div>

      {/* Quick Tool Actions Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStatusFilter('pending_review')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              statusFilter === 'pending_review'
                ? 'bg-amber-500 text-white'
                : 'bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>กรองรายการรอตรวจสอบ ({pendingCount})</span>
          </button>

          <button
            onClick={onOpenCategoriesModal}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#2E7D32]" />
            <span>จัดการหมวดหมู่</span>
          </button>

          <button
            onClick={onOpenRevisionsModal}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-[#2E7D32]" />
            <span>ประวัติการแก้ไข ({revisions.length})</span>
          </button>

          {currentUser.role === 'super_admin' && (
            <button
              onClick={onOpenUsersModal}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span>จัดการผู้ดูแล ({users.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Recipe Management Table Section */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
        
        {/* Table Search & Filter controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="relative flex-1 w-full max-w-md">
            <input
              type="text"
              placeholder="ค้นหาตามชื่อตำรับ หรือคำอธิบาย..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#2E7D32]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Status Selector */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="all">ทุกสถานะ ({totalCount})</option>
              <option value="published">เผยแพร่แล้ว ({publishedCount})</option>
              <option value="pending_review">รอตรวจสอบ ({pendingCount})</option>
              <option value="draft">แบบร่าง ({draftCount})</option>
              <option value="archived">เก็บถาวร ({archivedCount})</option>
            </select>

            {/* Category Selector */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
            >
              <option value="all">ทุกหมวดหมู่</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Recipes Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm text-slate-700">
            <thead className="bg-[#2E7D32] text-white uppercase text-[11px] font-bold">
              <tr>
                <th className="px-4 py-3">ชื่อตำรับยาสมุนไพร</th>
                <th className="px-4 py-3">หมวดหมู่</th>
                <th className="px-4 py-3 text-center">สถานะ</th>
                <th className="px-4 py-3">อัปเดตล่าสุด</th>
                <th className="px-4 py-3">ผู้จัดการ</th>
                <th className="px-4 py-3 text-right">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredRecipes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    ไม่พบรายการตำรับยาตามเงื่อนไขที่กำหนด
                  </td>
                </tr>
              ) : (
                filteredRecipes.map((recipe) => {
                  const cat = categories.find((c) => c.id === recipe.category_id);
                  const statusInfo = getStatusBadge(recipe.status);

                  return (
                    <tr key={recipe.id} className="hover:bg-slate-50 transition-colors">
                      {/* Name & Short Desc */}
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-900 line-clamp-1">{recipe.recipe_name}</div>
                        <div className="text-[11px] text-slate-500 line-clamp-1">{recipe.short_description}</div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-3 font-medium text-slate-700">
                        {cat ? cat.name : 'ทั่วไป'}
                      </td>

                      {/* Status Badge */}
                      <td className="px-4 py-3 text-center">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border inline-block ${statusInfo.bg}`}>
                          {statusInfo.label}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3 text-slate-500 text-xs">
                        {new Date(recipe.updated_at).toLocaleDateString('th-TH')}
                      </td>

                      {/* Updated By */}
                      <td className="px-4 py-3 text-slate-600 text-xs">
                        {recipe.updated_by}
                      </td>

                      {/* Action buttons */}
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* View Detail */}
                          <button
                            onClick={() => onSelectRecipe(recipe)}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                            title="ดูรายละเอียด"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Edit Recipe */}
                          <button
                            onClick={() => onEditRecipe(recipe)}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                            title="แก้ไขตำรับ"
                          >
                            <Edit className="w-4 h-4" />
                          </button>

                          {/* Publish / Status Actions */}
                          {(currentUser.role === 'super_admin' || currentUser.role === 'reviewer') && (
                            <>
                              {recipe.status !== 'published' && (
                                <button
                                  onClick={() => onChangeStatus(recipe.id, 'published')}
                                  className="px-2 py-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
                                  title="อนุมัติเผยแพร่"
                                >
                                  เผยแพร่
                                </button>
                              )}

                              {recipe.status === 'published' && (
                                <button
                                  onClick={() => onChangeStatus(recipe.id, 'draft')}
                                  className="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-800 text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
                                  title="ยกเลิกการเผยแพร่"
                                >
                                  กลับเป็นร่าง
                                </button>
                              )}
                            </>
                          )}

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() => handleDeleteConfirm(recipe)}
                            className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="ลบตำรับยาสมุนไพร"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Custom Delete Confirm Modal */}
      {recipeToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-slate-800">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900">ยืนยันการลบตำรับยา</h3>
                <p className="text-xs text-slate-500">การดำเนินการนี้ไม่สามารถย้อนกลับได้</p>
              </div>
            </div>

            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
              คุณต้องการลบตำรับยา <strong className="text-rose-700">"{recipeToDelete.recipe_name}"</strong> ออกจากระบบใช่หรือไม่?
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setRecipeToDelete(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs sm:text-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteRecipe(recipeToDelete.id);
                  setRecipeToDelete(null);
                }}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>ยืนยันการลบ</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
