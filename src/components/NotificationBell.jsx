import { useSelector } from "react-redux";

function NotificationBell() {
  const notifications = useSelector( (state) => state.notification.items);

  const unreadCount = notifications.filter(
    (n) => !n.isRead
  ).length;

  return (
    <div>
      🔔 Notifications ({unreadCount})
    </div>
  );
}

export default NotificationBell;