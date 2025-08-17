import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { useEngageSettings } from "@/context/EngageSettingsContext";
import { EngageSettingsType } from "@/context/EngageSettingsContext";
import { SaveChangesFooter } from "@/components/SaveChangesFooter";
import { useAccount } from "@/context/AccountContext";
import { useTranslation } from "react-i18next";

const EngageSettingsVariables = () => {
  const { settings, setSettings } = useEngageSettings();
  const [draftSettings, setDraftSettings] = useState<EngageSettingsType>(settings);
  const { data } = useAccount();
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

  const handleAccountChange = (field: keyof EngageSettingsType['accountVariables'], value: string) => {
    setDraftSettings(prev => ({
      ...prev,
      accountVariables: { ...prev.accountVariables, [field]: value },
    }));
  };

  const handleContactChange = (field: keyof EngageSettingsType['contactVariables'], value: string) => {
    setDraftSettings(prev => ({
      ...prev,
      contactVariables: { ...prev.contactVariables, [field]: value },
    }));
  };

  const phoneNumbers = data.phoneNumbers || [];

  return (
    <div className="relative flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto px-8 pt-4 pb-8">
        <div className="max-w-4xl">
          {/* Account Variables */}
          <section>
            <h2 className="text-2xl font-bold mb-2">{t('engageSettings.variables.accountTitle')}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('engageSettings.variables.accountDescription')}
            </p>
            <div className="space-y-4">
              {/* Table Header */}
              <div className="flex text-sm font-medium text-gray-500 border-b pb-2">
                <div className="w-1/3">{t('engageSettings.variables.variable')}</div>
                <div className="w-2/3">{t('engageSettings.variables.value')}</div>
              </div>
              {/* Company Name */}
              <div className="flex items-center">
                <div className="w-1/3 font-medium">{t('engageSettings.variables.companyName')}</div>
                <div className="w-2/3">
                  <Input
                    value={draftSettings.accountVariables.companyName}
                    onChange={(e) => handleAccountChange('companyName', e.target.value)}
                  />
                </div>
              </div>
              {/* Company Address */}
              <div className="flex items-center">
                <div className="w-1/3 font-medium">{t('engageSettings.variables.companyAddress')}</div>
                <div className="w-2/3">
                  <Input
                    placeholder={t('engageSettings.variables.companyAddressPlaceholder')}
                    value={draftSettings.accountVariables.companyAddress}
                    onChange={(e) => handleAccountChange('companyAddress', e.target.value)}
                  />
                </div>
              </div>
              {/* Company Email */}
              <div className="flex items-center">
                <div className="w-1/3 font-medium">{t('engageSettings.variables.companyEmail')}</div>
                <div className="w-2/3">
                  <Input
                    type="email"
                    placeholder={t('engageSettings.variables.companyEmailPlaceholder')}
                    value={draftSettings.accountVariables.companyEmail}
                    onChange={(e) => handleAccountChange('companyEmail', e.target.value)}
                  />
                </div>
              </div>
              {/* Company Phone Number */}
              <div className="flex items-center">
                <div className="w-1/3 font-medium">{t('engageSettings.variables.companyPhone')}</div>
                <div className="w-2/3">
                  <Select
                    value={draftSettings.accountVariables.companyPhoneNumber}
                    onValueChange={(value) => handleAccountChange('companyPhoneNumber', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t('engageSettings.variables.companyPhonePlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      {phoneNumbers.map((pn: any) => (
                        <SelectItem key={pn.id} value={pn.number}>{pn.number}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Variables */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold mb-2">{t('engageSettings.variables.contactTitle')}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('engageSettings.variables.contactDescription')}
            </p>
            <div className="relative w-64 mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input placeholder={t('engageSettings.variables.searchPlaceholder')} className="pl-10" />
            </div>
            <div className="space-y-4">
              {/* Table Header */}
              <div className="flex text-sm font-medium text-gray-500 border-b pb-2">
                <div className="w-1/3">{t('engageSettings.variables.variable')}</div>
                <div className="w-2/3">{t('engageSettings.variables.defaultValue')}</div>
              </div>
              {/* First Name */}
              <div className="flex items-center">
                <div className="w-1/3 font-medium">{t('engageSettings.variables.firstName')}</div>
                <div className="w-2/3">
                  <Input
                    value={draftSettings.contactVariables.firstName}
                    onChange={(e) => handleContactChange('firstName', e.target.value)}
                  />
                </div>
              </div>
              {/* Last Name */}
              <div className="flex items-center">
                <div className="w-1/3 font-medium">{t('engageSettings.variables.lastName')}</div>
                <div className="w-2/3">
                  <Input
                    value={draftSettings.contactVariables.lastName}
                    onChange={(e) => handleContactChange('lastName', e.target.value)}
                  />
                </div>
              </div>
              {/* Full Name */}
              <div className="flex items-center">
                <div className="w-1/3 font-medium">{t('engageSettings.variables.fullName')}</div>
                <div className="w-2/3">
                  <Input
                    value={draftSettings.contactVariables.fullName}
                    onChange={(e) => handleContactChange('fullName', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {isDirty && <SaveChangesFooter onSave={handleSave} onDiscard={handleDiscard} />}
    </div>
  );
};

export default EngageSettingsVariables;