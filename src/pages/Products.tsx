import { useState } from "react";
import { InfoBanner } from "@/components/InfoBanner";
import { Phone, Video, ChevronDown } from "lucide-react";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { useNavigate } from "react-router-dom";
import { INITIAL_USERS } from "@/data/initialModel"; // Fixed import

function Products() {
  // Example content for the Products page
  const [showBanner, setShowBanner] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="p-8">
      {showBanner && (
        <InfoBanner onClose={() => setShowBanner(false)}>
          Welcome to the Products page! Here you can manage your products.
        </InfoBanner>
      )}
      <h1 className="text-3xl font-bold mb-4">Products</h1>
      <p className="text-lg text-gray-600 mb-4">
        This is the Products page. Use the navigation to explore more features.
      </p>
      <div className="flex gap-4">
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={() => navigate("/orders")}
        >
          <Phone className="w-5 h-5" />
          Phone system orders
        </button>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          onClick={() => navigate("/system-health")}
        >
          <Video className="w-5 h-5" />
          System health
        </button>
      </div>
    </div>
  );
}

export default Products;