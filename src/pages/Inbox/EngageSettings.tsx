import React, { useState, useEffect } from 'react';
import { StyledSwitch } from '@/components/ui/StyledSwitch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Info, ExternalLink } from 'lucide-react';
import { SaveChangesFooter } from '@/components/SaveChangesFooter';
import { useInboxState } from '@/hooks/useInboxState';
import { useAccount } from '@/context/AccountContext';
import { EngageSettingsType } from '@/context/EngageSettingsContext';
import { useEngageSettings } from '@/context/EngageSettingsContext';
import { useTranslation } from "react-i18next";
import EngageSettingsVariables from "./EngageSettingsVariables";

type Inbox = ReturnType<typeof useInboxState>['inboxes'][0];

type SettingsRowProps = {
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  info?: string;
  beta?: boolean;
};

const SettingsRow = ({ title, description, checked, onCheckedChange, disabled, info, beta }: SettingsRowProps) => (
  <div className="flex items-start justify-between py-4">
    <div className="pr-8">
      <div className="flex items-center">
        <h3 className="font-medium text-black dark:text-white">{title}</h3>
        {beta && <span className="ml-2 text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full">Beta</span>}
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{description}</p>
      {info && (
        <div className="mt-2 flex items-start gap-2 bg-gray-50 p-3 rounded-md text-sm">
          <Info className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
          <span>{info}</span>
        </div>
      )}
    </div>
    <StyledSwitch checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
  </div>
);

export function InboxSettingsTab({ inbox, setInboxes }: { inbox: Inbox; setInboxes: (fn: (prev: Inbox[]) => Inbox[]) => void }) {
  const [draftSettings, setDraftSettings] = useState(inbox.settings);
  const { data } = useAccount();
  const chatAssistants = data.chatAssistants || [];

  useEffect(() => {
    setDraftSettings(inbox.settings);
  }, [inbox]);

  const isDirty = JSON.stringify(draftSettings) !== JSON.stringify(inbox.settings);

  const handleSave = () => {
    setInboxes(prev => prev.map(i => i.id === inbox.id ? { ...i, settings: draftSettings } : i));
  };

  const handleDiscard = () => {
    setDraftSettings(inbox.settings);
  };

  const handleChange = (section: keyof typeof draftSettings, key: string, value: any) => {
    setDraftSettings(prev => ({
      ...prev,
      [section]: {
        // @ts-ignore
        ...prev[section],
        [key]: value,
      },
    }));
  };

  return (
    <div className="relative flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto py-6">
          {/* General */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">General</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow
                title="Move conversations to another inbox"
                description="Allow conversations to be moved to another inbox. Once it's closed, any further messages will go back to this inbox."
                checked={draftSettings.general.allowMoveConversation}
                onCheckedChange={v => handleChange('general', 'allowMoveConversation', v)}
              />
            </div>
          </section>

          {/* Assignments */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Assignments</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow
                title="Assign conversations to reply"
                description="Require team members to assign themselves before they can reply to a conversation."
                checked={draftSettings.assignments.requireAssignment}
                onCheckedChange={v => handleChange('assignments', 'requireAssignment', v)}
              />
              <SettingsRow
                title="Auto-assign conversations fairly"
                description="Assign new conversations to whoever has the fewest open. If everyone has the same amount, the next new conversation will be assigned randomly."
                checked={draftSettings.assignments.autoAssignFairly}
                onCheckedChange={v => handleChange('assignments', 'autoAssignFairly', v)}
              />
              <SettingsRow
                title="View other's assigned conversations"
                description="Let team members see conversations that have been assigned to someone else."
                checked={draftSettings.assignments.viewOthersConversations}
                onCheckedChange={v => handleChange('assignments', 'viewOthersConversations', v)}
                info="Changing these permissions affects team members and agents only. Managers and supervisors always have these permissions enabled."
              />
              <SettingsRow
                title="Assign conversations to others"
                description="Let team members assign conversations directly to someone else."
                checked={draftSettings.assignments.assignToOthers}
                onCheckedChange={v => handleChange('assignments', 'assignToOthers', v)}
              />
            </div>
          </section>

          {/* After-hours */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">After-hours</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow
                title="Enable after-hours message & schedule"
                description="Select the time range for your after-hours message to appear and input a message for customers to see."
                checked={draftSettings.afterHours.enabled}
                onCheckedChange={v => handleChange('afterHours', 'enabled', v)}
              />
            </div>
          </section>

          {/* Chat Assistant */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Chat assistant</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow
                title="Enable chat assistant"
                description="Have a chat assistant provide smart responses to FAQs such as store hours or location."
                checked={draftSettings.chatAssistant.enabled}
                onCheckedChange={v => handleChange('chatAssistant', 'enabled', v)}
              />
              <div className="py-4">
                <h3 className="font-medium text-black">Select a chat assistant</h3>
                <div className="flex items-center gap-4 mt-2">
                  <Select
                    value={draftSettings.chatAssistant.assistantId || "none"}
                    onValueChange={(value) => handleChange('chatAssistant', 'assistantId', value === "none" ? null : value)}
                    disabled={!draftSettings.chatAssistant.enabled}
                  >
                    <SelectTrigger className="w-[280px]">
                      <SelectValue placeholder="Select an assistant" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No assistant</SelectItem>
                      {chatAssistants.map((assistant: any) => (
                        <SelectItem key={assistant.id} value={assistant.id}>
                          {assistant.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" disabled={!draftSettings.chatAssistant.enabled || !draftSettings.chatAssistant.assistantId}>Edit chat flow</Button>
                </div>
                <a href="#" className="text-sm text-blue-600 mt-2 inline-block">Create a new chat assistant</a>
              </div>
            </div>
          </section>

          {/* Satisfaction Survey */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Satisfaction survey</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow
                title="Enable satisfaction survey"
                description="Ask customers for a 1-5 satisfaction rating by sending a survey at the end of resolved conversations."
                checked={draftSettings.satisfactionSurvey.enabled}
                onCheckedChange={v => handleChange('satisfactionSurvey', 'enabled', v)}
              />
            </div>
          </section>

          {/* Language */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Language</h2>
            <div className="border-t border-b divide-y">
              <div className="py-4">
                <h3 className="font-medium text-black">Inbox queue language</h3>
                <Select defaultValue="en-us">
                  <SelectTrigger className="w-[280px] mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-us">English (United States)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-600 mt-2">Don't forget to change your webchat and after-hour messages.</p>
              </div>
            </div>
          </section>

          {/* Reading and typing */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Reading and typing</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow title="Show when end user reads messages" description="" checked={draftSettings.readingTyping.showUserReads} onCheckedChange={v => handleChange('readingTyping', 'showUserReads', v)} />
              <SettingsRow title="Show when team members read messages" description="" checked={draftSettings.readingTyping.showTeamReads} onCheckedChange={v => handleChange('readingTyping', 'showTeamReads', v)} />
              <SettingsRow title="Show when team members are typing" description="" checked={draftSettings.readingTyping.showTeamTyping} onCheckedChange={v => handleChange('readingTyping', 'showTeamTyping', v)} />
              <SettingsRow title="Show when end user is typing" description="" checked={draftSettings.readingTyping.showUserTyping} onCheckedChange={v => handleChange('readingTyping', 'showUserTyping', v)} />
              <SettingsRow title="Auto-resolve conversations if contacts opt out" description="Immediately resolve the conversation if a contact replies with an opt-out keyword." checked={draftSettings.readingTyping.autoResolveOnOptOut} onCheckedChange={v => handleChange('readingTyping', 'autoResolveOnOptOut', v)} />
            </div>
          </section>

          {/* Co-browsing */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Co-browsing</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow title="Enable co-browsing on desktop" description="Allow agents and customers to navigate together in real-time in a shared browser window." checked={draftSettings.coBrowsing.enabled} onCheckedChange={v => handleChange('coBrowsing', 'enabled', v)} />
            </div>
          </section>

          {/* AI analysis */}
          <section>
            <h2 className="text-2xl font-bold mb-2">AI analysis</h2>
            <div className="border-t border-b divide-y">
              <SettingsRow
                title="Summarize and measure your resolved conversations"
                description={<span>Auto-generate transcript summaries and sentiment analysis with OpenAI integration. <a href="#" className="text-blue-600 underline">Subject to GoTo AI terms.</a></span> as any}
                checked={draftSettings.aiAnalysis.enabled}
                onCheckedChange={v => handleChange('aiAnalysis', 'enabled', v)}
                beta
              />
            </div>
          </section>
        </div>
      </div>
      {isDirty && <SaveChangesFooter onSave={handleSave} onDiscard={handleDiscard} />}
    </div>
  );
};

const EngageSettingsUsersRoles = () => {
  const { t } = useTranslation();
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold">{t('engageSettings.usersRoles.title')}</h2>
      <p className="text-gray-600 dark:text-gray-400 mt-2">{t('engageSettings.usersRoles.description')}</p>
    </div>
  );
};

const EngageSettings = () => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="px-8 pt-8 pb-4">
        <h1 className="text-3xl font-bold">{t('engageSettings.title')}</h1>
      </div>
      <Tabs defaultValue="general" className="w-full flex flex-col flex-1">
        <div className="px-8 border-b border-gray-200 dark:border-gray-700">
          <TabsList className="bg-transparent p-0">
            <TabsTrigger value="general" className="text-base px-0 mr-8 pb-3 rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black dark:data-[state=active]:text-white data-[state=inactive]:text-gray-500 dark:data-[state=inactive]:text-gray-400">{t('engageSettings.tabs.general')}</TabsTrigger>
            <TabsTrigger value="variables" className="text-base px-0 mr-8 pb-3 rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black dark:data-[state=active]:text-white data-[state=inactive]:text-gray-500 dark:data-[state=inactive]:text-gray-400">{t('engageSettings.tabs.variables')}</TabsTrigger>
            <TabsTrigger value="users-roles" className="text-base px-0 pb-3 rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black dark:data-[state=active]:text-white data-[state=inactive]:text-gray-500 dark:data-[state=inactive]:text-gray-400">{t('engageSettings.tabs.usersRoles')}</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="general" className="flex-1 flex flex-col">
          <EngageSettingsGeneral />
        </TabsContent>
        <TabsContent value="variables" className="flex-1 flex flex-col">
          <EngageSettingsVariables />
        </TabsContent>
        <TabsContent value="users-roles">
          <EngageSettingsUsersRoles />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EngageSettings;