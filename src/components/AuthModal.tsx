import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, ShieldCheck, Check, KeyRound, Lock, Eye, EyeOff, ShieldAlert, ArrowLeft, Sparkles, User } from 'lucide-react';

interface AuthModalProps {
  currentUser: UserProfile;
  users: UserProfile[];
  onSelectUser: (user: UserProfile) => void;
  onSelectPublic: () => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  currentUser,
  users,
  onSelectUser,
  onSelectPublic,
  onClose
}) => {
  const [selectedUserForLogin, setSelectedUserForLogin] = useState<UserProfile | null>(null);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [loginSuccess, setLoginSuccess] = useState<boolean>(false);

  const handleSelectAccount = (user: UserProfile) => {
    // If selecting current active user, or if public user
    if (currentUser.uid === user.uid) {
      onClose();
      return;
    }

    // Admin account selection requires password verification
    setSelectedUserForLogin(user);
    setPasswordInput('');
    setErrorMessage('');
  };

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserForLogin) return;

    const expectedPassword = selectedUserForLogin.password || 'admin1234';

    if (passwordInput.trim() === expectedPassword) {
      setErrorMessage('');
      setLoginSuccess(true);
      setTimeout(() => {
        onSelectUser(selectedUserForLogin);
        onClose();
      }, 500);
    } else {
      setErrorMessage('รหัสผ่านไม่ถูกต้อง! กรุณาตรวจสอบรหัสผ่านอีกครั้ง (รหัสผ่านเริ่มต้น: admin1234)');
    }
  };

  const getRoleDetails = (role: string) => {
    switch (role) {
      case 'super_admin':
        return {
          title: 'Super Admin',
          color: 'bg-amber-100 text-amber-800 border-amber-300',
          desc: 'สิทธิ์สูงสุด: เพิ่ม แก้ไข ลบ เผยแพร่ จัดการหมวดหมู่ และจัดการผู้ใช้งาน'
        };
      case 'editor':
        return {
          title: 'Editor',
          color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          desc: 'สิทธิ์ผู้เขียน: สร้างและแก้ไขตำรับยา (ส่งเข้ากระบวนการตรวจสอบ)'
        };
      case 'reviewer':
        return {
          title: 'Reviewer',
          color: 'bg-blue-100 text-blue-800 border-blue-300',
          desc: 'สิทธิ์ผู้ตรวจสอบ: ตรวจสอบและอนุมัติการเผยแพร่ตำรับยาขึ้นระบบ'
        };
      default:
        return {
          title: 'Public User',
          color: 'bg-slate-100 text-slate-700 border-slate-300',
          desc: 'ประชาชนทั่วไป: ค้นหา อ่าน และดูเฉพาะตำรับยาที่เผยแพร่แล้ว'
        };
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800 space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step 1: Select Account */}
        {!selectedUserForLogin && (
          <>
            <div className="text-center space-y-1">
              <div className="w-12 h-12 bg-emerald-100 text-[#2E7D32] rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-xs">
                <KeyRound className="w-6 h-6 text-[#2E7D32]" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">เข้าสู่ระบบผู้ดูแลและจัดการสิทธิ์</h3>
              <p className="text-xs text-slate-500">
                เลือกบัญชีผู้ใช้เพื่อยืนยันรหัสผ่านและเข้าสู่ระบบบริหารจัดการตำรับยาสมุนไพร
              </p>
            </div>

            {/* Default Password Hint Banner */}
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2 text-xs text-amber-900">
              <Lock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">รหัสผ่านสำหรับ Admin ทุกบัญชี:</span>{' '}
                <code className="bg-amber-200/80 px-1.5 py-0.5 rounded text-amber-950 font-mono font-bold">admin1234</code>
                <p className="text-[11px] text-amber-700 mt-0.5">
                  (ต้องใส่รหัสผ่านก่อนเข้าสู่สิทธิ์ Super Admin, Editor, Reviewer)
                </p>
              </div>
            </div>

            {/* Roles list */}
            <div className="space-y-2.5">
              {users.map((user) => {
                const isSelected = currentUser.uid === user.uid;
                const details = getRoleDetails(user.role);

                return (
                  <button
                    key={user.uid}
                    onClick={() => handleSelectAccount(user)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-start justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 shadow-sm ring-1 ring-emerald-500'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80'
                    }`}
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs sm:text-sm text-slate-900">
                          {user.display_name}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${details.color}`}>
                          {details.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-tight">{details.desc}</p>
                      <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                        <User className="w-3 h-3 text-slate-400" />
                        {user.email}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 mt-1">
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-lg">
                          <Check className="w-3.5 h-3.5" /> กำลังใช้งาน
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-white border border-slate-300 px-2.5 py-1 rounded-lg hover:bg-slate-50">
                          <Lock className="w-3 h-3 text-slate-500" /> ใส่รหัสผ่าน
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

              {/* Public Guest Option */}
              <button
                onClick={() => {
                  onSelectPublic();
                  onClose();
                }}
                className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-start justify-between gap-3 cursor-pointer ${
                  currentUser.role === 'public_user'
                    ? 'bg-emerald-50 border-emerald-500 shadow-sm ring-1 ring-emerald-500'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100/80'
                }`}
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs sm:text-sm text-slate-900">
                      ประชาชนทั่วไป (Public User)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md border bg-slate-200 text-slate-700">
                      Guest
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-tight">
                    สิทธิ์อ่านทั่วไป: ค้นหา อ่าน และดูเฉพาะตำรับยาที่ได้รับอนุมัติเผยแพร่แล้วเท่านั้น (ไม่ต้องใช้รหัสผ่าน)
                  </p>
                </div>
                {currentUser.role === 'public_user' && (
                  <div className="p-1 rounded-full bg-[#2E7D32] text-white shrink-0 mt-1">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                )}
              </button>
            </div>
          </>
        )}

        {/* Step 2: Password Prompt Form */}
        {selectedUserForLogin && (
          <form onSubmit={handleVerifyPassword} className="space-y-4 animate-fade-in">
            <button
              type="button"
              onClick={() => setSelectedUserForLogin(null)}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> ย้อนกลับไปเลือกบัญชี
            </button>

            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#2E7D32] text-white flex items-center justify-center font-bold text-sm shrink-0">
                {selectedUserForLogin.display_name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <div className="font-bold text-sm text-slate-900 truncate">
                  {selectedUserForLogin.display_name}
                </div>
                <div className="text-xs text-slate-500 font-mono truncate">
                  {selectedUserForLogin.email}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>กรอกรหัสผ่าน Admin</span>
                <span className="text-[11px] text-amber-700 font-normal">
                  รหัสผ่านเริ่มต้น: <code className="font-mono font-bold bg-amber-100 px-1 rounded text-amber-900">admin1234</code>
                </span>
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="กรอกรหัสผ่าน..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoFocus
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-3.5 pr-10 py-2.5 text-sm focus:ring-2 focus:ring-[#2E7D32] focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {errorMessage && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-start gap-2 animate-shake">
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {loginSuccess && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>ยืนยันรหัสผ่านถูกต้อง! กำลังเข้าสู่ระบบ...</span>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedUserForLogin(null)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700 text-xs font-bold hover:bg-slate-100 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#2E7D32] hover:bg-[#236327] text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-[#C8A951]" />
                <span>ยืนยันเข้าสู่ระบบ</span>
              </button>
            </div>
          </form>
        )}

        <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 text-center">
          * รองรับการเชื่อมต่อ Firebase Authentication เมื่อเปิดใช้งานระบบคลาวด์
        </div>
      </div>
    </div>
  );
};

