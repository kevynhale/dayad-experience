import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const AppInbox = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/app/inbox") {
      document.title = "Inbox";
    }
  }, [location.pathname]);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Inbox Center</h1>
      <p className="text-lg text-gray-600">This is the Inbox Center page under the App section. Here you can manage all your app inboxes and related features.</p>
      <div style={{ color: "red", fontWeight: "bold" }}>DEBUG: AppInbox route matched!</div>
    </div>
  );
};
export default AppInbox;