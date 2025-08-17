import React, { useState } from 'react';
import { AiSettings, ApiStatus } from '@/components/AiSettings';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, Loader2, AlertCircle } from 'lucide-react';

const StatusIcon = ({ status, message }: { status: ApiStatus['state'], message: string }) => {
  switch (status) {
    case 'loading':
      return <Loader2 className="w-5 h-5 text-gray-500 animate-spin" title="Testing..." />;
    case 'success':
      return <CheckCircle2 className="w-5 h-5 text-green-600" title={message} />;
    case 'error':
      return <XCircle className="w-5 h-5 text-red-600" title={message} />;
    case 'idle':
    default:
      return <AlertCircle className="w-5 h-5 text-gray-400" title={message} />;
  }
};

export default function Apis() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>({ state: 'idle', message: 'No configuration found.' });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">API Settings</h1>
      <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-2xl">
        <AccordionItem value="item-1" className="border rounded-lg">
          <AccordionTrigger className="px-4 py-3 hover:no-underline">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold">AI Provider Configuration</h2>
              </div>
              <div className="flex items-center gap-2">
                <StatusIcon status={apiStatus.state} message={apiStatus.message} />
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-0 pb-4">
            <div className="border-t pt-4">
              <AiSettings onStatusChange={setApiStatus} />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}