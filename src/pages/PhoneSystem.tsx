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
import Calls from "./PhoneSystem/Calls";
import Voicemails from "./PhoneSystem/Voicemails";
import Fax from "./PhoneSystem/Fax";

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
    <Route path="dial-plans/:extension/edit" element={<DialPlanEditor />} />
    <Route element={<PhoneSystemLayout />}>
      <Route index element={<Navigate to="calls" replace />} />
      <Route path="calls" element={<Calls />} />
      <Route path="voicemails" element={<Voicemails />} />
      <Route path="fax" element={<Fax />} />
      <Route path="phone-numbers" element={<PhoneNumbers />} />
      <Route path="phone-numbers/:id" element={<PhoneNumberDetail />} />
      <Route path="extensions-overview" element={<ExtensionsOverview />} />
      <Route path="call-reports" element={<CallReports />} />
      <Route path="direct-extensions" element={<DirectExtensions />} />
      <Route path="dial-plans" element={<DialPlans />} />
      <Route path="ring-groups" element={<RingGroups />} />
      <Route path="virtual-fax" element={<VirtualFax />} />
      <Route path="shared-voicemail" element={<SharedVoicemail />} />
      <Route path="conference-bridges" element={<ConferenceBridges />} />
      <Route path="call-filters" element={<CallFilters />} />
      <Route path="schedules" element={<Schedules />} />
      <Route path="audio-library" element={<AudioLibrary />} />
      <Route path="directories" element={<Directories />} />
      <Route path="paging" element={<Paging />} />
      <Route path="sms-compliance" element={<SMSCompliance />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="call-queues" element={<CallQueues />} />
      <Route path="inboxes" element={<Inboxes />} />
      <Route path="outbound-queues" element={<OutboundQueues />} />
      <Route path="chat-assistants" element={<ChatAssistants />} />
      <Route path="flags" element={<Flags />} />
      <Route path="surveys" element={<Surveys />} />
      <Route path="users" element={<Users />} />
      <Route path="general-settings" element={<GeneralSettings />} />
      <Route path="extension-mappings" element={<ExtensionMappings />} />
      <Route path="network-access" element={<NetworkAccess />} />
      <Route path="outbound-proxies" element={<OutboundProxies />} />
      <Route path="registration-proxies" element={<RegistrationProxies />} />
      <Route path="sip-trunks" element={<SIPTrunks />} />
    </Route>
  </Routes>
);

export default PhoneSystem;