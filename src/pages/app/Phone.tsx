import React, { useState } from "react";
import { PhoneStandardLayout } from "@/components/PhoneStandardLayout";
import { CallList, Call } from "@/components/CallList";
import { CallDetailsPanel } from "@/components/CallDetailsPanel";
import { Routes, Route, Navigate } from "react-router-dom";

function CallsPage() {
  const [selectedCall, setSelectedCall] = useState<Call | null>(null);

  return (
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
  );
}

function Voicemails() {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <h1 className="text-4xl font-bold">Voicemails</h1>
    </div>
  );
}

function Fax() {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <h1 className="text-4xl font-bold">Fax</h1>
    </div>
  );
}

export default function Phone() {
  return (
    <Routes>
      <Route index element={<CallsPage />} />
      <Route path="voicemails" element={<Voicemails />} />
      <Route path="fax" element={<Fax />} />
      <Route path="*" element={<Navigate to="." replace />} />
    </Routes>
  );
}