import React, { useState } from 'react';
import { RecipeRevision } from '../types';
import { X, History, FileText, ArrowRight, Clock, User, Eye } from 'lucide-react';

interface RevisionHistoryModalProps {
  revisions: RecipeRevision[];
  onClose: () => void;
}

export const RevisionHistoryModal: React.FC<RevisionHistoryModalProps> = ({
  revisions,
  onClose
}) => {
  const [selectedRevision, setSelectedRevision] = useState<RecipeRevision | null>(null);

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'create':
        return { label: 'สร้างตำรับใหม่', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'update':
        return { label: 'แก้ไขข้อมูล', bg: 'bg-blue-100 text-blue-800 border-blue-300' };
      case 'publish':
        return { label: 'เผยแพร่สู่สาธารณะ', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'archive':
        return { label: 'เก็บถาวร', bg: 'bg-rose-100 text-rose-800 border-rose-300' };
      case 'delete':
        return { label: 'ลบข้อมูล', bg: 'bg-slate-200 text-slate-800 border-slate-400' };
      default:
        return { label: action, bg: 'bg-slate-100 text-slate-700' };
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800 space-y-5 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 text-[#2E7D32] rounded-xl">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">ประวัติการแก้ไขและอนุมัติข้อมูล</h3>
              <p className="text-xs text-slate-500">บันทึกความเปลี่ยนแปลงทุกการสร้าง แก้ไข เผยแพร่ และเก็บถาวร</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 overflow-hidden min-h-0">
          
          {/* Revisions List Column */}
          <div className="lg:col-span-5 border border-slate-200 rounded-xl overflow-y-auto space-y-2 p-2 bg-slate-50">
            {revisions.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-8">ยังไม่มีประวัติการแก้ไขข้อมูล</p>
            ) : (
              revisions.map((rev) => {
                const actionInfo = getActionBadge(rev.action);
                const isSelected = selectedRevision?.id === rev.id;

                return (
                  <button
                    key={rev.id}
                    onClick={() => setSelectedRevision(rev)}
                    className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#2E7D32] shadow-sm ring-1 ring-[#2E7D32]'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${actionInfo.bg}`}>
                        {actionInfo.label}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(rev.changed_at).toLocaleString('th-TH')}
                      </span>
                    </div>

                    <h4 className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-1">
                      {rev.recipe_name}
                    </h4>

                    <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1">
                      <User className="w-3 h-3 text-slate-400" />
                      <span>{rev.changed_by}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Details / Diff Column */}
          <div className="lg:col-span-7 border border-slate-200 rounded-xl p-4 overflow-y-auto bg-white flex flex-col justify-between">
            {selectedRevision ? (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-slate-900">
                      {selectedRevision.recipe_name}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-3">
                    <span>ผู้ดำเนินการ: <strong>{selectedRevision.changed_by}</strong></span>
                    <span>•</span>
                    <span>เวลา: {new Date(selectedRevision.changed_at).toLocaleString('th-TH')}</span>
                  </div>
                </div>

                {/* Diff Comparison */}
                <div className="space-y-3">
                  <h4 className="font-bold text-xs text-slate-700">เปรียบเทียบข้อมูลการเปลี่ยนแปลง:</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {/* Previous State */}
                    <div className="bg-rose-50/60 p-3 rounded-xl border border-rose-200 space-y-1">
                      <span className="font-bold text-rose-900 block text-[11px]">
                        ข้อมูลก่อนการเปลี่ยนแปลง (Previous):
                      </span>
                      {selectedRevision.previous_data ? (
                        <pre className="text-[10px] text-rose-950 whitespace-pre-wrap font-mono overflow-x-auto max-h-60 p-2 bg-white rounded-lg border border-rose-200">
                          {JSON.stringify(selectedRevision.previous_data, null, 2)}
                        </pre>
                      ) : (
                        <p className="text-[11px] text-rose-700 italic">ไม่มีข้อมูลก่อนหน้า (สร้างใหม่)</p>
                      )}
                    </div>

                    {/* New State */}
                    <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-200 space-y-1">
                      <span className="font-bold text-emerald-900 block text-[11px]">
                        ข้อมูลใหม่ (New State):
                      </span>
                      {selectedRevision.new_data ? (
                        <pre className="text-[10px] text-emerald-950 whitespace-pre-wrap font-mono overflow-x-auto max-h-60 p-2 bg-white rounded-lg border border-emerald-200">
                          {JSON.stringify(selectedRevision.new_data, null, 2)}
                        </pre>
                      ) : (
                        <p className="text-[11px] text-emerald-700 italic">ไม่มีข้อมูลใหม่ (ลบรายการ)</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 py-12 space-y-2">
                <Eye className="w-8 h-8 text-slate-300" />
                <p className="text-xs">เลือกรายการประวัติทางซ้ายมือเพื่อดูรายละเอียดการเปรียบเทียบข้อมูล</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
