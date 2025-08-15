import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";

const LanguageSettings = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">{t('settings.language.title')}</h1>
      <p className="text-lg text-gray-600 mb-8">{t('settings.language.description')}</p>
    
      <Select value={i18n.language} onValueChange={changeLanguage}>
        <SelectTrigger className="w-[280px]">
          <SelectValue placeholder={t('settings.language.selectPlaceholder')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">{t('settings.language.en-us')}</SelectItem>
          <SelectItem value="es">{t('settings.language.es-es')}</SelectItem>
          <SelectItem value="pt">{t('settings.language.pt-br')}</SelectItem>
          <SelectItem value="fr">{t('settings.language.fr-fr')}</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
export default LanguageSettings;