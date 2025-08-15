import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useTranslation } from "react-i18next";

const ThemePreview = ({ theme }: { theme: 'light' | 'dark' | 'system' }) => {
  const isDark = theme === 'dark';
  const isSystem = theme === 'system';
  
  return (
    <div className={`w-48 h-32 rounded-lg border-2 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} overflow-hidden relative`}>
      {isSystem && <div className="absolute w-1/2 h-full left-0 top-0 bg-white" />}
      <div className="flex h-full">
        <div className={`w-1/4 ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`} />
        <div className="flex-1 p-2">
          <div className={`h-3 rounded-sm mb-2 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />
          <div className={`h-8 rounded-sm ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />
          <div className={`h-3 w-1/2 rounded-sm mt-2 ${isDark ? 'bg-green-700' : 'bg-green-500'}`} />
        </div>
      </div>
    </div>
  );
};

const AppearanceSettings = () => {
  const { t } = useTranslation();

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">{t('settings.appearance.title')}</h1>
      <p className="text-lg text-gray-600 mb-8">{t('settings.appearance.description')}</p>
    
      <RadioGroup defaultValue="system" className="flex space-x-8">
        <div className="flex flex-col items-center space-y-2">
          <Label htmlFor="light" className="cursor-pointer">
            <ThemePreview theme="light" />
          </Label>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="light" id="light" />
            <Label htmlFor="light">{t('settings.appearance.light')}</Label>
          </div>
        </div>
        <div className="flex flex-col items-center space-y-2">
          <Label htmlFor="dark" className="cursor-pointer">
            <ThemePreview theme="dark" />
          </Label>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="dark" id="dark" />
            <Label htmlFor="dark">{t('settings.appearance.dark')}</Label>
          </div>
        </div>
        <div className="flex flex-col items-center space-y-2">
          <Label htmlFor="system" className="cursor-pointer">
            <ThemePreview theme="system" />
          </Label>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="system" id="system" />
            <Label htmlFor="system">{t('settings.appearance.system')}</Label>
          </div>
        </div>
      </RadioGroup>
    </div>
  );
};
export default AppearanceSettings;