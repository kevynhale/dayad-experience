import React, { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { InfoBanner } from "@/components/InfoBanner";
import { PhoneMockup } from "@/components/PhoneMockup";
import { useEngageSettings, EngageSettingsType } from "@/context/EngageSettingsContext";
import { SaveChangesFooter } from "@/components/SaveChangesFooter";

const EngageSettingsGeneral = () => {
  const { settings, setSettings } = useEngageSettings();
  const [draftSettings, setDraftSettings] = useState<EngageSettingsType>(settings);

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  const isDirty = JSON.stringify(draftSettings) !== JSON.stringify(settings);

  const handleSave = () => {
    setSettings(draftSettings);
  };

  const handleDiscard = () => {
    setDraftSettings(settings);
  };

  const handleChange = (field: keyof EngageSettingsType, value: boolean | string) => {
    setDraftSettings(prev => ({ ...prev, [field]: value }));
  };

  const baseMessage = "Thanks for your recent purchase. Use promo code for 25% off your next order. ABC123.";
  
  let finalMessage = baseMessage;
  if (draftSettings.includeCompany) {
    finalMessage = `This is the name : ${finalMessage}`;
  }
  if (draftSettings.includeOptOut && draftSettings.optOutMessage) {
    finalMessage = `${finalMessage}\n${draftSettings.optOutMessage}`;
  }

  const phoneMockupLines = finalMessage.split('\n');

  return (
    <div className="relative flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Campaign compliance and opt-out */}
            <section>
              <h2 className="text-2xl font-bold mb-2">Campaign compliance and opt-out</h2>
              <p className="text-gray-600 mb-6">
                These settings apply only to campaigns. Messages you send directly from Inbox are not affected.
              </p>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="include-company" className="font-medium text-black">Include my company name</label>
                    <p className="text-sm text-gray-500">Identify yourself at the start of campaign messages using your <span className="font-mono text-xs bg-gray-100 px-1 py-0.5 rounded">company name</span> variable.</p>
                  </div>
                  <Switch id="include-company" checked={draftSettings.includeCompany} onCheckedChange={(v) => handleChange('includeCompany', v)} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="include-opt-out" className="font-medium text-black">Include an opt-out message</label>
                  </div>
                  <Switch id="include-opt-out" checked={draftSettings.includeOptOut} onCheckedChange={(v) => handleChange('includeOptOut', v)} />
                </div>
                
                <div>
                  <Textarea
                    placeholder="Add an opt-out message"
                    value={draftSettings.optOutMessage}
                    onChange={(e) => handleChange('optOutMessage', e.target.value)}
                    className="min-h-[80px]"
                    disabled={!draftSettings.includeOptOut}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    If contacts reply with any of these keywords, they will no longer receive campaigns: STOP, END, CANCEL, UNSUBSCRIBE, or QUIT. Be sure to include one in your message. For example: Reply STOP to opt out.
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="send-confirmation" className="font-medium text-black">Send a confirmation when a contact opts out</label>
                  </div>
                  <Switch id="send-confirmation" checked={draftSettings.sendConfirmation} onCheckedChange={(v) => handleChange('sendConfirmation', v)} />
                </div>
                
                <div>
                  <Textarea
                    value={draftSettings.confirmationMessage}
                    onChange={(e) => handleChange('confirmationMessage', e.target.value)}
                    className="min-h-[80px]"
                    disabled={!draftSettings.sendConfirmation}
                  />
                </div>
              </div>
              
              <InfoBanner className="mt-6">
                It's your responsibility to comply with applicable laws, including laws that may require you to identify your company and include a way for recipients to opt out of future messages.
              </InfoBanner>
            </section>

            {/* Message Assistant */}
            <section>
              <h2 className="text-2xl font-bold mb-2">Message Assistant</h2>
              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor="message-assistant" className="font-medium text-black">Enable Message assistant for campaigns</label>
                  <p className="text-sm text-gray-500">Receive a warning if your campaign message risks being blocked by carriers. Subject to <a href="#" className="text-blue-600 underline">GoTo AI Terms</a>.</p>
                </div>
                <Switch id="message-assistant" checked={draftSettings.messageAssistant} onCheckedChange={(v) => handleChange('messageAssistant', v)} />
              </div>
            </section>
          </div>

          {/* Phone Mockup */}
          <div className="hidden lg:block pt-8">
            <PhoneMockup 
              lines={phoneMockupLines} 
              response={draftSettings.includeOptOut || draftSettings.sendConfirmation ? "STOP" : undefined}
              confirmation={draftSettings.sendConfirmation ? draftSettings.confirmationMessage : undefined}
            />
          </div>
        </div>
      </div>
      {isDirty && <SaveChangesFooter onSave={handleSave} onDiscard={handleDiscard} />}
    </div>
  );
};

const EngageSettingsVariables = () => (
  <div className="p-8">
    <h2 className="text-2xl font-bold">Variables</h2>
    <p className="text-gray-600 mt-2">This is the Variables page.</p>
  </div>
);

const EngageSettingsUsersRoles = () => (
  <div className="p-8">
    <h2 className="text-2xl font-bold">Users & roles</h2>
    <p className="text-gray-600 mt-2">This is the Users & roles page.</p>
  </div>
);

const EngageSettings = () => {
  return (
    <div className="flex flex-col h-full">
      <div className="px-8 pt-8">
        <h1 className="text-3xl font-bold">Engage settings</h1>
      </div>
      <Tabs defaultValue="general" className="w-full flex flex-col flex-1">
        <div className="px-8 border-b border-gray-200">
          <TabsList className="bg-transparent p-0">
            <TabsTrigger value="general" className="text-base px-0 mr-8 pb-3 rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:text-gray-500">General</TabsTrigger>
            <TabsTrigger value="variables" className="text-base px-0 mr-8 pb-3 rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:text-gray-500">Variables</TabsTrigger>
            <TabsTrigger value="users-roles" className="text-base px-0 pb-3 rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:text-gray-500">Users & roles</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="general" className="flex-1 flex flex-col">
          <EngageSettingsGeneral />
        </TabsContent>
        <TabsContent value="variables">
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