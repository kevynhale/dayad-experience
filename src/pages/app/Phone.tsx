import React, { useState } from "react";
import { PhoneStandardLayout } from "@/components/PhoneStandardLayout";
import { CallList, Call } from "@/components/CallList";
import { CallDetailsPanel } from "@/components/CallDetailsPanel";
import { VoicemailList, Voicemail } from "@/components/VoicemailList";
import { VoicemailDetailsPanel } from "@/components/VoicemailDetailsPanel";
import { Routes, Route, Navigate } from "react-router-dom";
import { BrowserFrame } from "@/components/BrowserFrame";

function CallsPage() {
  const [selectedCall, setSelectedCall] = useState<Call | null>(null);

  return (
    <BrowserFrame>
      <PhoneStandardLayout
        middle={
          <CallList
            selectedId={selectedCall ? selectedCall.id : null}
            onSelect={setSelectedCall}
          />
        }
        right={
          <CallDetailsPanel
            call={selectedCall}
            onClose={() => setSelectedCall(null)}
          />
        }
      />
    </BrowserFrame>
  );
}

function VoicemailsPage() {
  const [selectedVoicemail, setSelectedVoicemail] = useState<Voicemail | null>(null);

  return (
    <BrowserFrame>
      <PhoneStandardLayout
        middle={
          <VoicemailList
            selectedId={selectedVoicemail ? selectedVoicemail.id : null}
            onSelect={setSelectedVoicemail}
          />
        }
        right={
          <VoicemailDetailsPanel
            voicemail={selectedVoicemail}
            onClose={() => setSelectedVoicemail(null)}
          />
        }
      />
    </BrowserFrame>
  );
}

function Fax() {
  return (
    <BrowserFrame>
      <div className="flex items-center justify-center h-full w-full">
        <h1 className="text-4xl font-bold">Fax</h1>
      </div>
    </BrowserFrame>
  );
}

export default function Phone() {
  return (
    <Routes>
      <Route index element={<CallsPage />} />
      <Route path="voicemails" element={<VoicemailsPage />} />
      <Route path="fax" element={<Fax />} />
      <Route path="*" element={<Navigate to="." replace />} />
    </Routes>
  );
}