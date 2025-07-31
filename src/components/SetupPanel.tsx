import React from "react";
import { X } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";

const steps = [
  {
    title: "Add your locations",
    content: null,
    completed: true,
  },
  {
    title: "Get your phone numbers",
    content: null,
    completed: true,
  },
  {
    title: "Register emergency locations",
    content: null,
    completed: true,
  },
  {
    title: "Create a dial plan",
    content: null,
    completed: true,
  },
  {
    title: "Setup incoming calls",
    content: (
      <div className="pt-2">
        <div className="text-sm text-gray-700 mb-2">Choose where your inbound calls should be redirected</div>
        <div className="text-xs text-gray-500 font-semibold mb-1">519/524 numbers routed</div>
        <div className="flex flex-col gap-1 mb-2">
          {[
            "+1 412 388 8004",
            "+1 412 572 6143",
            "+1 412 904 7323",
            "+1 419 247 2452",
          ].map((num) => (
            <div key={num} className="flex justify-between items-center text-sm">
              <span>{num}</span>
              <span className="text-blue-700 font-semibold cursor-pointer">Route</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-col items-start">
          <a
            href="#"
            className="flex items-center gap-1 text-blue-700 text-sm font-medium hover:underline"
          >
            <span className="bg-black text-yellow-400 rounded px-1.5 py-0.5 font-bold text-xs mr-1">G</span>
            Discover GoTo Connect
          </a>
          <a href="#" className="text-xs text-blue-500 mt-1 hover:underline">Check your network</a>
        </div>
      </div>
    ),
    completed: false,
  },
];

export function SetupPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  // 4/5 steps completed = 80%
  const progress = 80;

  return (
    <div
      className={[
        "h-full bg-white shadow-2xl border-l border-gray-200 z-30 transition-transform duration-300 ease-in-out flex flex-col",
        open ? "translate-x-0" : "translate-x-full",
      ].join(" ")}
      style={{
        width: 380,
        minWidth: 380,
        maxWidth: 380,
        willChange: "transform",
        pointerEvents: open ? "auto" : "none",
        position: "relative",
        height: "100%",
      }}
      aria-hidden={!open}
    >
      <button
        className="absolute top-5 right-5 text-gray-500 hover:text-black z-10"
        onClick={onClose}
        aria-label="Close"
        type="button"
      >
        <X className="w-6 h-6" />
      </button>
      <div className="px-8 pt-8 pb-2">
        <h2 className="text-2xl font-bold mb-2">Setup</h2>
        <div className="text-sm text-gray-700 mb-4">Complete these steps to get your account up and running</div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-500 font-medium"> </span>
          <span className="text-base font-semibold text-gray-900">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2 bg-gray-100" />
      </div>
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        <Accordion type="single" collapsible defaultValue="5">
          {steps.map((step, idx) => (
            <AccordionItem
              key={step.title}
              value={(idx + 1).toString()}
              className="border-b-0"
            >
              <AccordionTrigger className="flex items-center gap-3 px-6 py-4 bg-white hover:bg-gray-50 rounded-none border-t border-gray-100">
                <span className="flex items-center justify-center w-7 h-7 rounded-full border-2 border-black bg-black">
                  {step.completed ? (
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="10" fill="black" />
                      <path d="M6 10.5l2.5 2.5L14 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <span className="text-base font-bold text-gray-700">{idx + 1}</span>
                  )}
                </span>
                <span className="text-base font-semibold text-gray-900 flex-1 text-left">{step.title}</span>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-4">
                {step.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}