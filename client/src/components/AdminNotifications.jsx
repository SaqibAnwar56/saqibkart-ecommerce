import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";

const timeAgo = (date) => {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

const iconFor = (type) => ({ NEW_ORDER: "🛍️", NEW_REVIEW: "⭐", NEW_CUSTOMER: "👤" }[type] || "🔔");

export default function AdminNotifications() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const previousIds = useRef(new Set());
  const initialized = useRef(false);
  const rootRef = useRef(null);

  const load = async (showToast = false) => {
    try {
      const { data } = await api.get("/notifications?limit=15");
      const next = data.notifications || [];
      if (showToast && initialized.current) {
        const fresh = next.filter((item) => !previousIds.current.has(item._id));
        fresh.slice(0, 2).forEach((item) => toast.info(`${item.title}: ${item.message}`, { toastId: item._id }));
      }
      previousIds.current = new Set(next.map((item) => item._id));
      setItems(next);
      setUnread(data.unreadCount || 0);
      initialized.current = true;
    } catch {
      // Supplementary UI: don't interrupt the admin workspace if notifications fail.
    }
  };

  useEffect(() => {
    load(false);
    const timer = window.setInterval(() => load(true), 10000);
    const close = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => { window.clearInterval(timer); document.removeEventListener("mousedown", close); };
  }, []);

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setItems((current) => current.map((item) => item._id === id ? { ...item, isRead: true } : item));
      setUnread((current) => Math.max(0, current - 1));
    } catch {}
  };

  const markAll = async () => {
    try {
      await api.put("/notifications/read-all");
      setItems((current) => current.map((item) => ({ ...item, isRead: true })));
      setUnread(0);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update notifications");
    }
  };

  return (
    <div className="admin-notification-root" ref={rootRef}>
      <button type="button" onClick={() => setOpen((value) => !value)} className="admin-notification-button" aria-label="Admin notifications" aria-expanded={open}>
        <span className="admin-bell">🔔</span>
        {unread > 0 && <span className="admin-notification-count">{unread > 99 ? "99+" : unread}</span>}
      </button>
      {open && (
        <div className="admin-notification-panel">
          <div className="admin-notification-head"><div><span>STORE ACTIVITY</span><h3>Notifications</h3></div>{unread > 0 && <button type="button" onClick={markAll}>Mark all read</button>}</div>
          <div className="admin-notification-list">
            {items.length === 0 ? <div className="admin-notification-empty"><b>All clear</b><span>New orders, reviews and customers will appear here.</span></div> : items.map((item) => {
              const target = item.order ? `/order/${item.order._id}` : item.product ? `/product/${item.product._id}` : "/admin/users";
              return <Link to={target} key={item._id} onClick={() => { if (!item.isRead) markRead(item._id); setOpen(false); }} className={`admin-notification-item ${item.isRead ? "read" : "unread"}`}>
                <span className="admin-notification-icon">{iconFor(item.type)}</span><span className="admin-notification-copy"><b>{item.title}</b><span>{item.message}</span><small>{timeAgo(item.createdAt)}</small></span>{!item.isRead && <i />}
              </Link>;
            })}
          </div>
          <div className="admin-notification-footer"><Link to="/admin">Open control center →</Link></div>
        </div>
      )}
    </div>
  );
}
