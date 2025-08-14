import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

function PhoneHome() {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <h1 className="text-4xl font-bold">Phone</h1>
    </div>
  );
}

function Calls() {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <h1 className="text-4xl font-bold">Calls</h1>
    </div>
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
      <Route index element={<PhoneHome />} />
      <Route path="calls" element={<Calls />} />
      <Route path="voicemails" element={<Voicemails />} />
      <Route path="fax" element={<Fax />} />
      <Route path="*" element={<Navigate to="." replace />} />
    </Routes>
  );
}