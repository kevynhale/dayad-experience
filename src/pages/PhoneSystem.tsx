import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { PhoneSystemTertiaryMenu } from "@/components/PhoneSystemTertiaryMenu";
import PhoneNumbers from "./PhoneSystem/PhoneNumbers";
import PhoneNumberDetail from "./PhoneSystem/PhoneNumberDetail";
import ExtensionsOverview from "./PhoneSystem/ExtensionsOverview";
import CallReports from "./PhoneSystem/CallReports";
import DirectExtensions from "./PhoneSystem/DirectExtensions";
import DialPlans from "./PhoneSystem/DialPlans";
import RingGroups from "./PhoneSystem/RingGroups";
import VirtualFax from "./PhoneSystem/VirtualFax";
import SharedVoicemail from "./PhoneSystem/SharedVoicemail";
import ConferenceBridges from "./PhoneSystem/ConferenceBridges";
import CallFilters from "./PhoneSystem/CallFilters";
import Schedules from "./PhoneSystem/Schedules";
import AudioLibrary from "./PhoneSystem/AudioLibrary";
import Directories from "./PhoneSystem/Directories";
import Paging from "./PhoneSystem/Paging";
import SMSCompliance from "./PhoneSystem/SMSCompliance";
import Dashboard from "./PhoneSystem/Dashboard";
import CallQueues from "./PhoneSystem/CallQueues";
import Inboxes from "./PhoneSystem/Inboxes";
import OutboundQueues from "./PhoneSystem/OutboundQueues";
import ChatAssistants from "./PhoneSystem/ChatAssistants";
import Flags from "./PhoneSystem/Flags";
import Surveys from "./PhoneSystem/Surveys";
import Users from "./PhoneSystem/Users";
import GeneralSettings from "./PhoneSystem/GeneralSettings";
import ExtensionMappings from "./PhoneSystem/ExtensionMappings";
import NetworkAccess from "./PhoneSystem/NetworkAccess";
import OutboundProxies from "./PhoneSystem/OutboundProxies";
import RegistrationProxies from "./PhoneSystem/RegistrationProxies";
import SIPTrunks from "./PhoneSystem/SIPTrunks";
import DialPlanEditor from "./PhoneSystem/DialPlanEditor";

const PhoneSystemLayout = () => (
  <div className="flex h-full min-h-0">
    <PhoneSystemTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white">
      <Outlet />
    </div>
  </div>
);

const PhoneSystem = () => (
  <Routes>
    {/* The editor route is OUTSIDE the layout so it renders full screen */}
    <Route path="/admin/phone-system/dial-plans/:extension/edit" element={<DialPlanEditor />} />
    <Route element={<PhoneSystemLayout />}>
      <Route index element={<Navigate to="/admin/phone-system/phone-numbers" replace />} />
      <Route path="/admin/phone-system/phone-numbers" element={<PhoneNumbers />} />
      <Route path="/admin/phone-system/phone-numbers/:id" element={<PhoneNumberDetail />} />
      <Route path="/admin/phone-system/extensions-overview" element={<ExtensionsOverview />} />
      <Route path="/admin/phone-system/call-reports" element={<CallReports />} />
      <Route path="/admin/phone-system/direct-extensions" element={<DirectExtensions />} />
      <Route path="/admin/phone-system/dial-plans" element={<DialPlans />} />
      <Route path="/admin/phone-system/ring-groups" element={<RingGroups />} />
      <Route path="/admin/phone-system/virtual-fax" element={<VirtualFax />} />
      <Route path="/admin/phone-system/shared-voicemail" element={<SharedVoicemail />} />
      <Route path="/admin/phone-system/conference-bridges" element={<ConferenceBridges />} />
      <Route path="/admin/phone-system/call-filters" element={<CallFilters />} />
      <Route path="/admin/phone-system/schedules" element={<Schedules />} />
      <Route path="/admin/phone-system/audio-library" element={<AudioLibrary />} />
      <Route path="/admin/phone-system/directories" element={<Directories />} />
      <Route path="/admin/phone-system/paging" element={<Paging />} />
      <Route path="/admin/phone-system/sms-compliance" element={<SMSCompliance />} />
      <Route path="/admin/phone-system/dashboard" element={<Dashboard />} />
      <Route path="/admin/phone-system/call-queues" element={<CallQueues />} />
      <Route path="/admin/phone-system/inboxes" element={<Inboxes />} />
      <Route path="/admin/phone-system/outbound-queues" element={<OutboundQueues />} />
      <Route path="/admin/phone-system/chat-assistants" element={<ChatAssistants />} />
      <Route path="/admin/phone-system/flags" element={<Flags />} />
      <Route path="/admin/phone-system/surveys" element={<Surveys />} />
      <Route path="/admin/phone-system/users" element={<Users />} />
      <Route path="/admin/phone-system/general-settings" element={<GeneralSettings />} />
      <Route path="/admin/phone-system/extension-mappings" element={<ExtensionMappings />} />
      <Route path="/admin/phone-system/network-access" element={<NetworkAccess />} />
      <Route path="/admin/phone-system/outbound-proxies" element={<OutboundProxies />} />
      <Route path="/admin/phone-system/registration-proxies" element={<RegistrationProxies />} />
      <Route path="/admin/phone-system/sip-trunks" element={<SIPTrunks />} />
    </Route>
  </Routes>
);

export default PhoneSystem;