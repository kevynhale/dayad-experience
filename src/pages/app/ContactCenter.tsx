import { AppTopBar } from "@/components/AppTopBar";
import { AppSideNav } from "@/components/AppSideNav";

const AppContactCenter = () => (
  <div className="flex flex-col min-h-screen bg-white">
    <AppTopBar />
    <div className="flex flex-1 min-h-0">
      <AppSideNav />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-4">Contact Center</h1>
        <p className="text-lg text-gray-600">This is the Contact Center subpage under App.</p>
      </div>
    </div>
  </div>
);
export default AppContactCenter;