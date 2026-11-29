import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Calendar, LayoutDashboard, Bell, LogOut, User, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';

const pillBase = 'px-3.5 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5 transition-all';
const pillActive = 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/80';
const pillIdle = 'text-slate-600 hover:text-slate-900 hover:bg-white/70';

export const Navbar = () => {
  const { user, isAuthenticated, isAdmin, isManager, logout } = useAuth();
  const { unreadCount, setIsOpen: openNotifications } = useNotifications();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const userMenuRef = useRef(null);

  // Menus close when you navigate, press Escape, or click anywhere outside the account menu
  useEffect(() => {
    setShowUserMenu(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!showUserMenu) return undefined;
    const onPointerDown = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
    };
    const onKey = (e) => e.key === 'Escape' && setShowUserMenu(false);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [showUserMenu]);

  // A soft shadow appears once the page scrolls under the bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const roleLabel = isAdmin ? 'Administrator' : isManager ? 'Facility manager' : 'Customer';
  const dashboardPath = isAdmin ? '/admin/dashboard' : isManager ? '/manager/dashboard' : '/dashboard';
  const dashboardLabel = isAdmin ? 'Admin console' : isManager ? 'Manager gate' : 'Dashboard';
  const initial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  // Related pages keep their section highlighted (a ticket belongs to "My bookings", a facility to "Find parking")
  const links = [
    { to: '/search', label: 'Find parking', icon: Search, active: pathname.startsWith('/search') || pathname.startsWith('/parking') },
    ...(isAuthenticated
      ? [
          { to: '/bookings', label: 'My bookings', icon: Calendar, active: pathname.startsWith('/bookings') || pathname.startsWith('/booking') || pathname.startsWith('/payment') },
          { to: dashboardPath, label: dashboardLabel, icon: LayoutDashboard, active: pathname === dashboardPath },
        ]
      : []),
  ];

  const handleLogout = () => {
    setShowUserMenu(false);
    setMobileMenuOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className={`sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b transition-shadow ${scrolled ? 'border-slate-200 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.18)]' : 'border-slate-200/70'}`}>
      <div className="h-0.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-400" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="group shrink-0" aria-label="SmartPark home">
          <Logo markClass="w-10 h-10 group-hover:scale-105 transition-transform" />
        </Link>

        {/* Primary navigation (desktop) */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1 p-1 rounded-full bg-slate-100/80 border border-slate-200/60">
          {links.map(({ to, label, icon: Icon, active }) => (
            <Link key={to} to={to} aria-current={active ? 'page' : undefined} className={`${pillBase} ${active ? pillActive : pillIdle}`}>
              <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {isAuthenticated && (
            <button
              type="button"
              onClick={() => openNotifications(true)}
              className="relative p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Notifications"
              aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
            >
              <Bell className="w-5 h-5" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
          )}

          {isAuthenticated ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setShowUserMenu((open) => !open)}
                className={`flex items-center gap-2 pl-1 pr-2 py-1 rounded-full border transition-all ${showUserMenu ? 'bg-slate-100 border-slate-300' : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300'}`}
                aria-haspopup="menu"
                aria-expanded={showUserMenu}
                aria-label="Account menu"
              >
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                  {initial}
                </span>
                <span className="hidden lg:block text-left leading-tight max-w-[9rem]">
                  <span className="block text-xs font-bold text-slate-800 truncate">{user?.name}</span>
                  <span className="block text-[11px] text-slate-500">{roleLabel}</span>
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>

              {showUserMenu && (
                <div role="menu" className="absolute right-0 mt-2.5 w-72 bg-white rounded-2xl shadow-2xl shadow-slate-900/10 border border-slate-200/80 overflow-hidden z-50">
                  <div className="px-4 py-4 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-600 text-white flex items-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-white/20 ring-2 ring-white/40 flex items-center justify-center text-lg font-bold shrink-0">{initial}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{user?.name}</p>
                      <p className="text-[11px] text-blue-100 truncate">{user?.email}</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">{roleLabel}</span>
                    </div>
                  </div>

                  <div className="p-1.5">
                    {[
                      { to: dashboardPath, label: dashboardLabel, icon: LayoutDashboard },
                      { to: '/bookings', label: 'My bookings', icon: Calendar },
                      { to: '/profile', label: 'Account settings', icon: User },
                    ].map(({ to, label, icon: Icon }) => (
                      <Link key={to} to={to} role="menuitem" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50">
                        <Icon className="w-4 h-4 text-slate-400" aria-hidden="true" />
                        {label}
                      </Link>
                    ))}
                  </div>

                  <div className="p-1.5 border-t border-slate-100">
                    <button type="button" role="menuitem" onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors">
                      <LogOut className="w-4 h-4" aria-hidden="true" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link to="/login" className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors">
                Sign in
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-md shadow-blue-600/25 transition-all flex items-center gap-1.5"
              >
                Get started <ArrowRight className="w-4 h-4 hidden sm:block" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden p-2.5 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <nav aria-label="Mobile" className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-4 space-y-1">
          {links.map(({ to, label, icon: Icon, active }) => (
            <Link key={to} to={to} aria-current={active ? 'page' : undefined} className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold ${active ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}>
              <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} aria-hidden="true" />
              {label}
            </Link>
          ))}
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <User className="w-4 h-4 text-slate-400" aria-hidden="true" /> Account settings
              </Link>
              <button type="button" onClick={handleLogout} className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50">
                <LogOut className="w-4 h-4" aria-hidden="true" /> Sign out
              </button>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link to="/login" className="flex-1 text-center px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200">Sign in</Link>
              <Link to="/register" className="flex-1 text-center px-3 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600">Get started</Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
};
