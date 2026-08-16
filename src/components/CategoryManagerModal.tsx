import React, { useState } from 'react';
import { HerbalCategory } from '../types';
import { X, Plus, Edit2, Trash2, Layers, Check } from 'lucide-react';

interface CategoryManagerModalProps {
  categories: HerbalCategory[];
  onClose: () => void;
  onAddCategory: (name: string, description?: string) => void;
  onUpdateCategory: (id: string, name: string, description?: string) => void;
  onDeleteCategory: (id: string) => void;
}

export const CategoryManagerModal: React.FC<CategoryManagerModalProps> = ({
  categories,
  onClose,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleStartEdit = (cat: HerbalCategory) => {
    setEditingId(cat.id);
    setNameInput(cat.name);
    setDescInput(cat.description || '');
    setErrorMsg('');
  };

  const handleStartAdd = () => {
    setEditingId('new');
    setNameInput('');
    setDescInput('');
    setErrorMsg('');
  };

  const handleSave = () => {
    if (!nameInput.trim()) {
      setErrorMsg('กรุณากรอกชื่อหมวดหมู่');
      return;
    }

    try {
      if (editingId === 'new') {
        onAddCategory(nameInput, descInput);
      } else if (editingId) {
        onUpdateCategory(editingId, nameInput, descInput);
      }
      setEditingId(null);
      setNameInput('');
      setDescInput('');
      setErrorMsg('');
    } catch (err: any) {
      setErrorMsg(err.message || 'เกิดข้อผิดพลาดในการบันทึก');
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบหมวดหมู่นี้?')) {
      try {
        onDeleteCategory(id);
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800 space-y-5 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 text-[#2E7D32] rounded-xl">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">จัดการหมวดหมู่สมุนไพร</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center shrink-0">
          <span className="text-xs text-slate-500">จำนวนหมวดหมู่ทั้งหมด {categories.length} รายการ</span>
          {editingId !== 'new' && (
            <button
              onClick={handleStartAdd}
              className="px-3.5 py-1.5 bg-[#2E7D32] hover:bg-[#236327] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              เพิ่มหมวดหมู่ใหม่
            </button>
          )}
        </div>

        {/* Inline Edit Form */}
        {editingId && (
          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 space-y-3 shrink-0">
            <h4 className="font-bold text-xs text-[#2E7D32]">
              {editingId === 'new' ? 'เพิ่มหมวดหมู่ใหม่' : 'แก้ไขหมวดหมู่'}
            </h4>
            {errorMsg && <p className="text-xs text-rose-600">{errorMsg}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="ชื่อหมวดหมู่..."
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-[#2E7D32]"
              />
              <input
                type="text"
                placeholder="คำอธิบายสั้นๆ..."
                value={descInput}
                onChange={(e) => setDescInput(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-[#2E7D32]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="px-3 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-300"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-1 bg-[#2E7D32] text-white rounded-lg text-xs font-bold hover:bg-[#236327]"
              >
                บันทึก
              </button>
            </div>
          </div>
        )}

        {/* Categories Table */}
        <div className="overflow-y-auto flex-1 rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-100 uppercase text-[10px] font-bold text-slate-500">
              <tr>
                <th className="px-4 py-2.5">ชื่อหมวดหมู่</th>
                <th className="px-4 py-2.5">คำอธิบาย</th>
                <th className="px-4 py-2.5 text-center">จำนวนตำรับ</th>
                <th className="px-4 py-2.5 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-900">{cat.name}</td>
                  <td className="px-4 py-3 text-slate-500 max-w-xs truncate">{cat.description || '-'}</td>
                  <td className="px-4 py-3 text-center font-semibold text-emerald-800">
                    {cat.recipe_count || 0}
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button
                      onClick={() => handleStartEdit(cat)}
                      className="p-1 rounded-md text-emerald-700 hover:bg-emerald-50"
                      title="แก้ไข"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="p-1 rounded-md text-rose-600 hover:bg-rose-50"
                      title="ลบ"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
