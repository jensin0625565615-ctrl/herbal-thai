import React, { useState } from 'react';
import { UserProfile, AdminRole } from '../types';
import { X, UserPlus, Shield, Trash2, Edit2, Check, Key, Eye, EyeOff } from 'lucide-react';

interface UserManagerModalProps {
  users: UserProfile[];
  currentUser: UserProfile;
  onClose: () => void;
  onAddUser: (email: string, displayName: string, role: AdminRole, password?: string) => void;
  onUpdateRole: (uid: string, role: AdminRole) => void;
  onUpdatePassword?: (uid: string, newPassword: string) => void;
  onDeleteUser: (uid: string) => void;
}

export const UserManagerModal: React.FC<UserManagerModalProps> = ({
  users,
  currentUser,
  onClose,
  onAddUser,
  onUpdateRole,
  onUpdatePassword,
  onDeleteUser
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('admin1234');
  const [role, setRole] = useState<AdminRole>('editor');
  const [errorMsg, setErrorMsg] = useState('');
  const [editingPasswordUid, setEditingPasswordUid] = useState<string | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState<string>('');
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !displayName.trim() || !password.trim()) {
      setErrorMsg('กรุณากรอกข้อมูลและรหัสผ่านให้ครบถ้วน');
      return;
    }

    try {
      onAddUser(email, displayName, role, password);
      setEmail('');
      setDisplayName('');
      setPassword('admin1234');
      setShowAddForm(false);
      setErrorMsg('');
    } catch (err: any) {
      setErrorMsg(err.message || 'เกิดข้อผิดพลาด');
    }
  };

  const togglePasswordVisibility = (uid: string) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [uid]: !prev[uid]
    }));
  };

  const handleSaveNewPassword = (uid: string) => {
    if (!newPasswordInput.trim()) return;
    if (onUpdatePassword) {
      onUpdatePassword(uid, newPasswordInput.trim());
    }
    setEditingPasswordUid(null);
    setNewPasswordInput('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800 space-y-5 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 text-[#2E7D32] rounded-xl">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 leading-tight">จัดการผู้ดูแลระบบและรหัสผ่าน</h3>
              <p className="text-xs text-slate-500">กำหนดสิทธิ์การใช้งานและแก้ไขรหัสผ่านสำหรับเจ้าหน้าที่และผู้เชี่ยวชาญ</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action button */}
        <div className="flex justify-between items-center shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            ผู้ดูแลระบบทั้งหมด {users.length} ท่าน | รหัสผ่านเริ่มต้น: <code className="font-mono font-bold bg-amber-100 text-amber-900 px-1 rounded">admin1234</code>
          </span>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-3.5 py-1.5 bg-[#2E7D32] hover:bg-[#236327] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            เพิ่มผู้ดูแลใหม่
          </button>
        </div>

        {/* Add User Form */}
        {showAddForm && (
          <form onSubmit={handleAddSubmit} className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 space-y-3 shrink-0 animate-fade-in">
            <h4 className="font-bold text-xs text-[#2E7D32] flex items-center gap-1.5">
              <UserPlus className="w-4 h-4" /> เพิ่มผู้ดูแลระบบรายใหม่
            </h4>
            {errorMsg && <p className="text-xs text-rose-600 font-semibold">{errorMsg}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <input
                type="email"
                placeholder="อีเมลผู้ใช้งาน..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-[#2E7D32]"
              />
              <input
                type="text"
                placeholder="ชื่อ-นามสกุล..."
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-[#2E7D32]"
              />
              <input
                type="text"
                placeholder="รหัสผ่านเข้าใช้งาน..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-mono focus:ring-2 focus:ring-[#2E7D32]"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as AdminRole)}
                className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold focus:ring-2 focus:ring-[#2E7D32]"
              >
                <option value="editor">Editor (สิทธิ์เขียน)</option>
                <option value="reviewer">Reviewer (สิทธิ์ตรวจสอบ)</option>
                <option value="super_admin">Super Admin (สิทธิ์สูงสุด)</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-300"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-4 py-1 bg-[#2E7D32] text-white rounded-lg text-xs font-bold hover:bg-[#236327] shadow-xs"
              >
                บันทึกบัญชี
              </button>
            </div>
          </form>
        )}

        {/* Users List */}
        <div className="overflow-y-auto flex-1 rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-100 uppercase text-[10px] font-bold text-slate-500 sticky top-0">
              <tr>
                <th className="px-4 py-2.5">ชื่อผู้ดูแล</th>
                <th className="px-4 py-2.5">อีเมล</th>
                <th className="px-4 py-2.5">รหัสผ่าน (Password)</th>
                <th className="px-4 py-2.5">ระดับสิทธิ์ (Role)</th>
                <th className="px-4 py-2.5 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.map((u) => {
                const pass = u.password || 'admin1234';
                const isPassVisible = visiblePasswords[u.uid];
                const isEditingThisPass = editingPasswordUid === u.uid;

                return (
                  <tr key={u.uid} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-slate-900">
                      {u.display_name}
                      {u.uid === currentUser.uid && (
                        <span className="ml-1.5 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-md">
                          คุณ
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-500 font-mono">{u.email}</td>
                    
                    {/* Password Column */}
                    <td className="px-4 py-3">
                      {isEditingThisPass ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            value={newPasswordInput}
                            onChange={(e) => setNewPasswordInput(e.target.value)}
                            placeholder="รหัสผ่านใหม่..."
                            className="bg-white border border-slate-300 rounded px-2 py-1 text-xs font-mono w-28 focus:outline-hidden focus:ring-1 focus:ring-[#2E7D32]"
                            autoFocus
                          />
                          <button
                            onClick={() => handleSaveNewPassword(u.uid)}
                            className="p-1 bg-[#2E7D32] text-white rounded hover:bg-[#236327]"
                            title="บันทึกรหัสผ่านใหม่"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingPasswordUid(null)}
                            className="p-1 bg-slate-200 text-slate-600 rounded hover:bg-slate-300"
                            title="ยกเลิก"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 font-mono text-slate-700">
                          <span>{isPassVisible ? pass : '••••••••'}</span>
                          <button
                            onClick={() => togglePasswordVisibility(u.uid)}
                            className="text-slate-400 hover:text-slate-600 p-0.5"
                            title={isPassVisible ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                          >
                            {isPassVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          {currentUser.role === 'super_admin' && (
                            <button
                              onClick={() => {
                                setEditingPasswordUid(u.uid);
                                setNewPasswordInput(pass);
                              }}
                              className="text-amber-700 hover:text-amber-900 p-0.5 ml-1"
                              title="เปลี่ยนรหัสผ่าน"
                            >
                              <Key className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <select
                        value={u.role}
                        onChange={(e) => onUpdateRole(u.uid, e.target.value as AdminRole)}
                        disabled={currentUser.role !== 'super_admin'}
                        className="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-xs font-semibold"
                      >
                        <option value="super_admin">Super Admin</option>
                        <option value="editor">Editor</option>
                        <option value="reviewer">Reviewer</option>
                      </select>
                    </td>

                    <td className="px-4 py-3 text-right">
                      {u.uid !== currentUser.uid && currentUser.role === 'super_admin' && (
                        <button
                          onClick={() => onDeleteUser(u.uid)}
                          className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50 transition-colors"
                          title="ลบบัญชีผู้ใช้"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
