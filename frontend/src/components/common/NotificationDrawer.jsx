import React, { useEffect } from 'react';
import { Bell, CheckCheck, X, Clock } from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { useBackdropClose } from '../../hooks/useBackdropClose';

const formatWhen = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • ${d.toLocaleDateString([], { month: 'short', day: 'numeric' })}`;
};

export const NotificationDrawer = () => {
  const { notifications, unreadCount, isOpen, setIsOpen, markAsRead, markAllAsRead } = useNotifications();
  const backdropProps = useBackdropClose(() => setIsOpen(false));

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" {...backdropProps} />

      <aside role="dialog" aria-modal="true" aria-labelledby="notifications-title" className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-400" aria-hidden="true" />
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-blue-600/25">
                <Bell className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="notifications-title" className="font-extrabold text-slate-900 text-base leading-tight">Notifications</h2>
                <p className="text-xs text-slate-500">{unreadCount > 0 ? `${unreadCount} unread` : 'You are all caught up'}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="px-2.5 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-1.5"
                  title="Mark all as read"
                >
                  <CheckCheck className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Mark all read</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close notifications"
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-50/60">
            {notifications.length === 0 ? (
              <div className="py-20 text-center text-slate-400">
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-3">
                  <Bell className="w-6 h-6 text-slate-300" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-slate-600">No notifications yet</p>
                <p className="text-xs mt-1">Updates on your parking bookings will appear here.</p>
              </div>
            ) : (
              notifications.map((n) => (
                <button
                  type="button"
                  key={n.id}
                  onClick={() => !n.read && markAsRead(n.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    n.read ? 'bg-white border-slate-200/80 hover:border-slate-300' : 'bg-blue-50/70 border-blue-200 hover:bg-blue-50 shadow-sm'
                  }`}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className={`text-sm font-bold ${n.read ? 'text-slate-800' : 'text-blue-900'}`}>{n.title}</span>
                    {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0 mt-1" aria-label="Unread" />}
                  </span>
                  <span className="block text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</span>
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-2.5">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {formatWhen(n.createdAt)}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
