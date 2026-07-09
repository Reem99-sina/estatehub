"use client";
import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationAsRead,
  useNotification,
} from "@/action/notification";
import { useAuth } from "@/hooks/useAuth";
import clsx from "clsx";
import { Bell } from "lucide-react";
import { useState } from "react";

export function NotificationComponent() {
  const { data } = useNotification();
  const { mutateAsync: markAsRead } = useMarkNotificationAsRead();
  const { mutateAsync: markAll } = useMarkAllNotificationsAsRead();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const notifications = data?.data ?? [];
  const unreadCount = notifications?.filter((n) => !n?.isRead).length;
  return (
    <div className="relative">
      <button onClick={() => setOpen((prev) => !prev)} className="relative">
        <Bell className="w-6 h-6 text-white cursor-pointer" />

        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          className={clsx(
            user?.role == "customer" ? "right-0" : "-left-2",
            "absolute   mt-3 w-96 rounded-xl border border-slate-700 bg-slate-900 shadow-2xl  z-100",
          )}
        >
          <div className="flex items-center justify-between border-b border-slate-700 p-4">
            <h3 className="font-semibold text-white">Notifications</h3>

            {notifications?.length > 0 && (
              <button
                onClick={() => {
                  markAll();
                  setOpen(false);
                }}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                Mark all as read
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications?.length === 0 ? (
              <p className="p-6 text-center text-slate-400">No notifications</p>
            ) : (
              notifications?.map((notification) => (
                <button
                  key={notification._id}
                  onClick={async () => {
                    if (!notification.isRead) {
                      await markAsRead({
                        notificationId: notification._id,
                      });
                      setOpen(false);
                    }
                  }}
                  className={`w-full border-b border-slate-800 p-4 text-left transition hover:bg-slate-800 ${
                    !notification.isRead ? "bg-slate-800/70" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-white">
                        {notification?.title}
                      </h4>

                      <p className="mt-1 text-sm text-slate-400">
                        {notification?.body}
                      </p>

                      <p className="mt-2 text-xs text-slate-500">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>

                    {!notification.isRead && (
                      <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
