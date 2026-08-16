import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  LayoutDashboard,
  UserCheck,
  Menu,
  X,
  Leaf,
  ShieldCheck,
  Layers,
  Info,
  LogOut,
  UserPlus,
  Plus
} from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  currentTab?: string;
  activeTab?: string;
  onNavigate: (tab: string) => void;
  currentUser: UserProfile;
  onOpenAuthModal: () => void;
  onOpenCreateModal?: () => void;
  onQuickSearch?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  activeTab,
  onNavigate,
  currentUser,
  onOpenAuthModal,
  onOpenCreateModal,
  onQuickSearch
}) => {
  const selectedTab = activeTab || currentTab || 'home';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onQuickSearch && searchInput.trim()) {
      onQuickSearch(searchInput.trim());
      onNavigate('recipes');
    }
  };

  const navItems = [
    { id: 'home', label: 'หน้าหลัก', icon: Leaf },
    { id: 'recipes', label: 'ตำรับสมุนไพร', icon: BookOpen },
    { id: 'categories', label: 'หมวดหมู่', icon: Layers },
    { id: 'about', label: 'เกี่ยวกับระบบ', icon: Info }
  ];

  if (currentUser.role !== 'public_user') {
    navItems.push({ id: 'admin', label: 'ระบบจัดการ (Admin)', icon: LayoutDashboard });
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'super_admin':
        return { label: 'Super Admin', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'editor':
        return { label: 'Editor', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'reviewer':
        return { label: 'Reviewer', bg: 'bg-blue-100 text-blue-800 border-blue-300' };
      default:
        return { label: 'ประชาชนทั่วไป', bg: 'bg-slate-100 text-slate-700 border-slate-300' };
    }
  };

  const badge = getRoleBadge(currentUser.role);

  return (
    <header className="sticky top-0 z-40 bg-[#2E7D32] text-white shadow-md border-b border-emerald-800/40">
      {/* Top micro bar for Thai Government / Credibility Notice */}
      <div className="bg-[#1b5e20] text-emerald-100 text-[11px] sm:text-xs py-1 px-4 border-b border-emerald-900/50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A951]" />
            <span>คลังข้อมูลตำรับยาสมุนไพรไทยเพื่อการศึกษาและการเรียนรู้ v2.0</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span>มาตรฐานข้อมูลเปิดภูมิปัญญาสมุนไพรไทย</span>
            <span className="text-emerald-400">|</span>
            <span className="text-[#C8A951]">สิทธิ์ผู้ใช้: {badge.label}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand Logo */}
          <button
            onClick={() => {
              onNavigate('home');
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-hidden"
          >
            <div className="w-10 h-10 rounded-2xl bg-white/10 group-hover:bg-white/20 border border-emerald-400/30 flex items-center justify-center transition-all shadow-xs">
              <Leaf className="w-6 h-6 text-[#C8A951] group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-bold text-base sm:text-lg tracking-tight text-white flex items-center gap-1.5 leading-tight">
                <span>คลังข้อมูลตำรับยาสมุนไพรไทย</span>
              </div>
              <p className="text-[10px] sm:text-xs text-emerald-200 font-light tracking-wide">
                Thai Herbal Knowledge Center
              </p>
            </div>
          </button>

          {/* Quick Header Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center flex-1 max-w-sm mx-4 relative"
          >
            <input
              type="text"
              placeholder="ค้นหาตำรับ ยา หรือสรรพคุณ..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full bg-emerald-900/60 border border-emerald-700/60 rounded-full pl-9 pr-4 py-1.5 text-xs sm:text-sm text-white placeholder-emerald-300/70 focus:outline-hidden focus:ring-2 focus:ring-[#C8A951] focus:bg-emerald-950/80 transition-all"
            />
            <Search className="w-4 h-4 text-emerald-300 absolute left-3 pointer-events-none" />
          </form>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = selectedTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#2E7D32] shadow-sm font-semibold'
                      : 'text-emerald-100 hover:bg-emerald-800/60 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#2E7D32]' : 'text-emerald-300'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Account / Role Switcher Action */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={onOpenAuthModal}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-900/80 hover:bg-emerald-900 border border-emerald-600/50 text-white text-xs font-medium transition-all shadow-xs cursor-pointer group"
              title="สลับสิทธิ์การใช้งาน (Admin / Editor / Reviewer / Public)"
            >
              <div className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${badge.bg}`}>
                {badge.label}
              </div>
              <span className="hidden lg:inline text-emerald-100 group-hover:text-white truncate max-w-[120px]">
                {currentUser.display_name}
              </span>
              <UserCheck className="w-3.5 h-3.5 text-[#C8A951]" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenAuthModal}
              className="sm:hidden p-1.5 rounded-lg bg-emerald-900/60 text-xs text-white border border-emerald-700/60"
            >
              <UserCheck className="w-4 h-4 text-[#C8A951]" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-emerald-800 text-emerald-100 hover:text-white hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#1b5e20] border-t border-emerald-800 px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="ค้นหาตำรับ ยา หรือสรรพคุณ..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full bg-emerald-950/80 border border-emerald-700/60 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-emerald-300/70"
            />
            <Search className="w-4 h-4 text-emerald-300 absolute left-3 top-2.5" />
          </form>

          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = selectedTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                    isActive
                      ? 'bg-white text-[#2E7D32] font-semibold'
                      : 'text-emerald-100 hover:bg-emerald-800/80'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-emerald-800/80 flex items-center justify-between text-xs">
            <div className="text-emerald-200">
              สิทธิ์ปัจจุบัน: <strong className="text-white">{currentUser.display_name}</strong>
            </div>
            <button
              onClick={() => {
                onOpenAuthModal();
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-1.5 bg-[#C8A951] text-[#263238] font-semibold rounded-lg shadow-xs"
            >
              สลับสิทธิ์ใช้งาน
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
