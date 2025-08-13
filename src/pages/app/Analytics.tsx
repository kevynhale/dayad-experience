import { AppTopBar } from "@/components/AppTopBar";
import { AppSideNav } from "@/components/AppSideNav";

const AppAnalytics = () => (
  <div className="flex flex-col min-h-screen bg-white">
    <AppTopBar />
    <div className="flex flex-1 min-h-0">
      <AppSideNav />
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-4">App Analytics</h1>
        <p className="text-lg text-gray-600">This is the Analytics page under the App section. Each app subpage is unique.</p>
      </div>
    </div>
  </div>
);
export default AppAnalytics;