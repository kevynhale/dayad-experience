import { AppTopBar } from "@/components/AppTopBar";

const AppPage = () => (
  <div className="flex flex-col min-h-screen bg-white">
    <AppTopBar />
    <div className="flex-1 p-8">
      <h1 className="text-3xl font-bold mb-4">App</h1>
      <p className="text-lg text-gray-600">This is a new empty page at /app.</p>
    </div>
  </div>
);
export default AppPage;