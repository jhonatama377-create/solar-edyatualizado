
import React from 'react';
import type { Notification } from '../types';
import { BellIcon } from './IconComponents';

// A helper to format time since the notification
const timeSince = (date: Date): string => {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return `${Math.floor(interval)} anos atrás`;
  interval = seconds / 2592000;
  if (interval > 1) return `${Math.floor(interval)} meses atrás`;
  interval = seconds / 86400;
  if (interval > 1) return `${Math.floor(interval)} dias atrás`;
  interval = seconds / 3600;
  if (interval > 1) return `${Math.floor(interval)} horas atrás`;
  interval = seconds / 60;
  if (interval > 1) return `${Math.floor(interval)} minutos atrás`;
  if (seconds < 5) return "agora mesmo";
  return `${Math.floor(seconds)} segundos atrás`;
};

interface NotificationPanelProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ notifications, onMarkAsRead, onMarkAllAsRead, onClearAll }) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden flex flex-col">
      <div className="p-4 border-b border-slate-200 flex-shrink-0">
        <h3 className="font-bold text-slate-800">Notificações</h3>
      </div>
      {notifications.length === 0 ? (
        <div className="text-center p-8 text-slate-500">
          <BellIcon className="w-12 h-12 mx-auto text-slate-300" />
          <p className="mt-2">Nenhuma notificação por aqui.</p>
        </div>
      ) : (
        <>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map(notification => (
              <div
                key={notification.id}
                onClick={() => onMarkAsRead(notification.id)}
                className={`flex items-start p-4 cursor-pointer hover:bg-slate-50 border-b border-slate-100 ${!notification.read ? 'bg-blue-50' : ''}`}
              >
                {!notification.read && <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-3 shrink-0"></div>}
                <div className={`flex-1 ${notification.read ? 'ml-5' : ''}`}>
                  <p className="text-sm text-slate-700">
                    {notification.message} <strong>{notification.linkName}</strong>.
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{timeSince(new Date(notification.timestamp))}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center p-2 bg-slate-50 border-t border-slate-200 flex-shrink-0">
            {unreadCount > 0 ? (
              <button onClick={onMarkAllAsRead} className="text-xs font-semibold text-blue-600 hover:underline px-2 py-1">
                Marcar todas como lidas
              </button>
            ) : <div />}
            <button onClick={onClearAll} className="text-xs font-semibold text-red-600 hover:underline px-2 py-1">
              Limpar todas
            </button>
          </div>
        </>
      )}
    </div>
  );
};
