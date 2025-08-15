import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";

const Office365Icon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.3333 3H3V11.3333H11.3333V3Z" fill="#F25022"/>
    <path d="M21 3H12.6667V11.3333H21V3Z" fill="#7FBA00"/>
    <path d="M11.3333 12.6667H3V21.0001H11.3333V12.6667Z" fill="#00A4EF"/>
    <path d="M21 12.6667H12.6667V21.0001H21V12.6667Z" fill="#FFB900"/>
  </svg>
);

const GoogleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25C22.56 11.42 22.49 10.62 22.36 9.84H12V14.48H18.19C17.92 16.07 17.22 17.44 16.19 18.25V21.09H20.04C21.66 19.43 22.56 17.09 22.56 14.25V12.25Z" fill="#4285F4"/>
    <path d="M12 23C15.24 23 17.95 21.92 19.92 20.19L16.11 17.45C15.08 18.16 13.67 18.6 12 18.6C9.08 18.6 6.6 16.73 5.64 14.29H1.79V17.14C3.75 20.94 7.54 23 12 23Z" fill="#34A853"/>
    <path d="M5.64 14.29C5.45 13.76 5.34 13.19 5.34 12.6C5.34 12.01 5.45 11.44 5.64 10.91V8.06H1.79C0.96 9.67 0.5 11.53 0.5 13.5C0.5 15.47 0.96 17.33 1.79 18.94L5.64 16.19V14.29Z" fill="#FBBC05"/>
    <path d="M12 5.4C13.66 5.4 15.09 6.02 16.2 7.09L19.92 3.48C17.95 1.82 15.24 0.9 12 0.9C7.54 0.9 3.75 3.06 1.79 6.86L5.64 9.71C6.6 7.27 9.08 5.4 12 5.4Z" fill="#EA4335"/>
  </svg>
);

const CalendarSettings = () => {
  const { t } = useTranslation();

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">{t('settings.calendar.title')}</h1>
      <p className="text-lg text-gray-600 mb-8">
        {t('settings.calendar.description')}
      </p>

      <div className="space-y-6">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-4">
            <Office365Icon />
            <div>
              <h3 className="font-semibold">{t('settings.calendar.office365Title')}</h3>
              <p className="text-sm text-gray-600">{t('settings.calendar.office365Description')}</p>
            </div>
          </div>
          <Button variant="outline">{t('settings.calendar.disconnect')}</Button>
        </div>
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-4">
            <GoogleIcon />
            <div>
              <h3 className="font-semibold">{t('settings.calendar.googleTitle')}</h3>
              <p className="text-sm text-gray-600">{t('settings.calendar.googleDescription')}</p>
            </div>
          </div>
          <Button variant="outline" disabled>
            {t('settings.calendar.connect')} <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};
export default CalendarSettings;