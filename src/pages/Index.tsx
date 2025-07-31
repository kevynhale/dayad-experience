import { MadeWithDyad } from "@/components/made-with-dyad";
import { TopBar } from "@/components/TopBar";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-100" style={{ marginLeft: 176 }}>
      <TopBar />
      <div className="flex flex-col items-center justify-center h-[calc(100vh-56px)]">
        <h1 className="text-4xl font-bold mb-4">Welcome to Your Blank App</h1>
        <p className="text-xl text-gray-600">
          Start building your amazing project here!
        </p>
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;