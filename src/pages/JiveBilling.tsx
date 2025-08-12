import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { JiveBillingTertiaryMenu } from "@/components/JiveBillingTertiaryMenu";
import Invoices from "./JiveBilling/Invoices";
import PaymentOptions from "./JiveBilling/PaymentOptions";

const JiveBillingLayout = () => (
  <div className="flex h-full min-h-0">
    <JiveBillingTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white">
      <Outlet />
    </div>
  </div>
);

const JiveBilling = () => (
  <Routes>
    <Route element={<JiveBillingLayout />}>
      <Route index element={<Navigate to="/admin/jive-billing/invoices" replace />} />
      <Route path="/admin/jive-billing/invoices" element={<Invoices />} />
      <Route path="/admin/jive-billing/payment-options" element={<PaymentOptions />} />
    </Route>
  </Routes>
);

export default JiveBilling;