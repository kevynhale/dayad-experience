import React, { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { InfoBanner } from "@/components/InfoBanner";
import { PhoneMockup } from "@/components/PhoneMockup";
import { useEngageSettings, EngageSettingsType } from "@/context/EngageSettingsContext";
import { SaveChangesFooter } from "@/components/SaveChangesFooter";
import { useTranslation } from "react-i18next";

const EngageSettingsGeneral = () => {
  const { settings, setSettings } = useEngageSettings();
  const [draftSettings, setDraftSettings] = useState<EngageSettingsType>(settings);
  const { t } = useTranslation();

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

  const baseMessage = t('engageSettings.general.baseMessage');
  
  let finalMessage = baseMessage;
  if (draftSettings.includeCompany) {
    finalMessage = `${t('engageSettings.general.companyNamePrefix')}${finalMessage}`;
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
              <h2 className="text-2xl font-bold mb-2">{t('engageSettings.general.complianceTitle')}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {t('engageSettings.general.complianceDescription')}
              </p>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="include-company" className="font-medium text-black dark:text-white">{t('engageSettings.general.includeCompanyLabel')}</label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('engageSettings.general.includeCompanyDescription')}</p>
                  </div>
                  <Switch id="include-company" checked={draftSettings.includeCompany} onCheckedChange={(v) => handleChange('includeCompany', v)} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="include-opt-out" className="font-medium text-black dark:text-white">{t('engageSettings.general.includeOptOutLabel')}</label>
                  </div>
                  <Switch id="include-opt-out" checked={draftSettings.includeOptOut} onCheckedChange={(v) => handleChange('includeOptOut', v)} />
                </div>
                
                <div>
                  <Textarea
                    placeholder={t('engageSettings.general.optOutPlaceholder')}
                    value={draftSettings.optOutMessage}
                    onChange={(e) => handleChange('optOutMessage', e.target.value)}
                    className="min-h-[80px]"
                    disabled={!draftSettings.includeOptOut}
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {t('engageSettings.general.optOutDescription')}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="send-confirmation" className="font-medium text-black dark:text-white">{t('engageSettings.general.sendConfirmationLabel')}</label>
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
                {t('engageSettings.general.complianceBanner')}
              </InfoBanner>
            </section>

            {/* Message Assistant */}
            <section>
              <h2 className="text-2xl font-bold mb-2">{t('engageSettings.general.messageAssistantTitle')}</h2>
              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor="message-assistant" className="font-medium text-black dark:text-white">{t('engageSettings.general.messageAssistantLabel')}</label>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('engageSettings.general.messageAssistantDescription')} <a href="#" className="text-blue-600 underline">{t('engageSettings.general.goToAiTerms')}</a>.</p>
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

const EngageSettingsVariables = () => {
  const { t } = useTranslation();
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold">{t('engageSettings.variables.title')}</h2>
      <p className="text-gray-600 dark:text-gray-400 mt-2">{t('engageSettings.variables.description')}</p>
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