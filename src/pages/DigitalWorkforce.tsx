import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { DigitalWorkforceTertiaryMenu } from "@/components/DigitalWorkforceTertiaryMenu";
import GettingStartedGuide from "./DigitalWorkforce/GettingStartedGuide";
import AIReceptionists from "./DigitalWorkforce/AIReceptionists";
import Knowledge from "./DigitalWorkforce/Knowledge";
import InfoCapture from "./DigitalWorkforce/InfoCapture";

const DigitalWorkforceLayout = () => (
  <div className="flex h-full min-h-0">
    <DigitalWorkforceTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white">
      <Outlet />
    </div>
  </div>
);

const DigitalWorkforce = () => (
  <Routes>
    <Route element={<DigitalWorkforceLayout />}>
      <Route index element={<Navigate to="/admin/digital-workforce/getting-started" replace />} />
      <Route path="/admin/digital-workforce/getting-started" element={<GettingStartedGuide />} />
      <Route path="/admin/digital-workforce/ai-receptionists" element={<AIReceptionists />} />
      <Route path="/admin/digital-workforce/knowledge" element={<Knowledge />} />
      <Route path="/admin/digital-workforce/info-capture" element={<InfoCapture />} />
    </Route>
  </Routes>
);

export default DigitalWorkforce;