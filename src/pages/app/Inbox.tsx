import { AppTopBar } from "@/components/AppTopBar";
import { AppSideNav } from "@/components/AppSideNav";

const AppInbox = () => (
  <div className="flex flex-col min-h-screen bg-white">
    <AppTopBar />
    <div className="flex flex-1 min-h-0">
      <AppSideNav />
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-4">Inbox Center</h1>
        <p className="text-lg text-gray-600">This is the Inbox Center page under the App section. Here you can manage all your app inboxes and related features.</p>
      </div>
    </div>
  </div>
);
export default AppInbox;