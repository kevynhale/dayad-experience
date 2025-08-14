import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Circle, ChevronRight, ChevronLeft, Users, User, Plus, Info, Download, Search, Phone, Clock, Calendar, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

// ...Stepper, StepWriteMessage, StepRecipients, StepFinalize, StepReview unchanged...

export default function CampaignCreateFlow() {
  const [step, setStep] = useState(0);
  const [tab, setTab] = useState("Groups");
  // Form state
  const [name, setName] = useState("New Campaign 8/14/2025");
  const [message, setMessage] = useState("");
  const [sendTime, setSendTime] = useState(0);
  const [skipOpen, setSkipOpen] = useState(true);
  const [onlyDuringHours, setOnlyDuringHours] = useState(true);

  const navigate = useNavigate();

  function handleNext() {
    setStep(s => Math.min(3, s + 1));
  }
  function handleBack() {
    setStep(s => Math.max(0, s - 1));
  }

  return (
    <div className="w-full min-h-screen bg-white flex flex-col">
      <div className="px-12 pt-8 pb-2">
        <input
          className="border border-gray-300 rounded px-3 py-2 text-lg font-semibold mb-2 w-full max-w-xs"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <Stepper step={step} />
      </div>
      <div className="flex-1 px-12 py-2">
        {step === 0 && (
          <StepWriteMessage name={name} setName={setName} message={message} setMessage={setMessage} />
        )}
        {step === 1 && (
          <StepRecipients tab={tab} setTab={setTab} />
        )}
        {step === 2 && (
          <StepFinalize
            sendTime={sendTime}
            setSendTime={setSendTime}
            skipOpen={skipOpen}
            setSkipOpen={setSkipOpen}
            onlyDuringHours={onlyDuringHours}
            setOnlyDuringHours={setOnlyDuringHours}
          />
        )}
        {step === 3 && (
          <StepReview name={name} message={message} />
        )}
      </div>
      {/* Footer actions */}
      <div className="w-full border-t border-gray-200 px-12 py-4 flex items-center justify-between bg-white">
        <Button
          variant="outline"
          className="border-green-700 text-green-700 font-medium px-6 py-2 rounded"
          type="button"
          onClick={() => navigate("/app/inbox/campaigns")}
        >
          Cancel
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-gray-300 text-black font-medium px-6 py-2 rounded" type="button">
            Save draft
          </Button>
          {step > 0 && (
            <Button variant="outline" className="border-green-700 text-green-700 font-medium px-6 py-2 rounded" type="button" onClick={handleBack}>
              Back
            </Button>
          )}
          {step < 3 ? (
            <Button className="bg-black text-white font-medium px-6 py-2 rounded" type="button" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button className="bg-black text-white font-medium px-6 py-2 rounded" type="button">
              Send campaign
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}