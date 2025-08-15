import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const Office365Icon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 4H12V12H4V4Z" fill="#FF3B30"/>
    <path d="M4 12H12V20H4V12Z" fill="#007AFF"/>
    <path d="M12 4H20V12H12V4Z" fill="#34C759"/>
    <path d="M12 12H20V20H12V12Z" fill="#FF9500"/>
  </svg>
);

const GoogleIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.9999 12.2272C21.9999 11.3909 21.9272 10.5909 21.7863 9.81815H12.2727V14.4363H17.7363C17.5136 15.9 16.7727 17.1454 15.6545 17.9318V20.6363H19.4363C21.0818 19.1272 21.9999 16.9 21.9999 14.2272V12.2272Z" fill="#4285F4"/>
    <path d="M12.2727 22C15.1182 22 17.5136 21.0682 19.4364 19.6364L15.6545 16.9318C14.75 17.55 13.6091 17.9318 12.2727 17.9318C9.57273 17.9318 7.24091 16.1318 6.36818 13.7227H2.48182V16.5C4.36818 20.2091 8.00455 22 12.2727 22Z" fill="#34A853"/>
    <path d="M6.36818 13.7227C6.14545 13.0954 6.02727 12.4227 6.02727 11.7272C6.02727 11.0318 6.14545 10.3591 6.36818 9.73179V6.93179H2.48182C1.71818 8.33179 1.27273 9.95452 1.27273 11.7272C1.27273 13.5 1.71818 15.1227 2.48182 16.5L6.36818 13.7227Z" fill="#FBBC05"/>
    <path d="M12.2727 5.52273C13.7182 5.52273 15.2273 6.06818 16.3455 7.15909L19.5136 3.99091C17.5136 2.19091 15.1182 1.25 12.2727 1.25C8.00455 1.25 4.36818 3.79091 2.48182 6.93182L6.36818 9.73182C7.24091 7.32273 9.57273 5.52273 12.2727 5.52273Z" fill="#EA4335"/>
  </svg>
);

const CalendarSettings = () => {
  const [officeConnected, setOfficeConnected] = React.useState(true);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Calendar</h1>
      <p className="text-base text-gray-600 mb-8 max-w-2xl">
        Connect your calendar to see all your events in GoTo. You can sync only 1 calendar at a time. Reload your browser after connecting to finish.
      </p>

      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center p-4 border border-gray-200 rounded-lg">
          <Office365Icon />
          <div className="ml-4 flex-1">
            <h2 className="font-semibold text-lg">Office 365 Calendar</h2>
            <p className="text-sm text-gray-500">View your events in the Meetings tab and sync your GoTo availability to your calendar status</p>
          </div>
          {officeConnected ? (
            <Button variant="outline" onClick={() => setOfficeConnected(false)}>Disconnect</Button>
          ) : (
            <Button variant="secondary" disabled>
              Connect <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>

        <div className="flex items-center p-4 border border-gray-200 rounded-lg">
          <GoogleIcon />
          <div className="ml-4 flex-1">
            <h2 className="font-semibold text-lg">Google Calendar</h2>
            <p className="text-sm text-gray-500">View your events in the Meetings tab</p>
          </div>
          {!officeConnected ? (
            <Button variant="secondary" onClick={() => setOfficeConnected(true)}>
              Connect <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button variant="secondary" disabled>
              Connect <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarSettings;