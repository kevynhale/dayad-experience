import { ExtensionsOverviewTable } from "@/components/ExtensionsOverviewTable";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const ExtensionsOverview = () => (
  <div className="flex flex-col h-full min-h-0 w-full max-w-6xl mx-auto px-0">
    <div className="flex items-center justify-between px-8 pt-8 pb-2">
      <h1 className="text-3xl font-bold text-black">Extensions</h1>
      <Button
        className="bg-black text-white hover:bg-gray-900 px-4 py-2 text-base font-semibold flex items-center gap-2"
        type="button"
      >
        Add extension
        <ChevronDown className="w-4 h-4 ml-1" />
      </Button>
    </div>
    <div className="flex-1 min-h-0 flex flex-col px-8 pb-0">
      <ExtensionsOverviewTable />
    </div>
  </div>
);

export default ExtensionsOverview;