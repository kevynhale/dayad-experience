import React, { useRef, useState, useEffect } from "react";

const STEPS = [
  { label: "Write your message" },
  { label: "Pick your recipients" },
  { label: "Finalize your campaign" },
  { label: "Review and send campaign" },
];

function formatDate(date: Date) {
  // mm/dd/yyyy
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

type CampaignCreateHeaderProps = {
  name: string;
  setName: (name: string) => void;
  createdAt: Date;
  step: number; // 0-based
};

export function CampaignCreateHeader({ name, setName, createdAt, step }: CampaignCreateHeaderProps) {
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState(name);
  const inputRef = useRef<HTMLInputElement>(null);

  // Default name if empty
  const defaultName = `New Campaign ${formatDate(createdAt)}`;
  const displayName = name || defaultName;

  // When editing starts, select all text
  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  // When name prop changes (from parent), update input
  useEffect(() => {
    setInput(name);
  }, [name]);

  function handleSave() {
    setEditing(false);
    setName(input.trim() || defaultName);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditing(false);
      setInput(name);
    }
  }

  // Stepper progress: percent = (step+1)/steps
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="w-full px-8 pt-6 pb-2 bg-white">
      <div className="flex items-center gap-4 mb-2">
        {editing ? (
          <input
            ref={inputRef}
            className="border-2 border-gray-300 rounded-lg px-4 py-2 text-2xl font-bold focus:border-green-700 focus:ring-2 focus:ring-green-100 transition w-[340px] max-w-full"
            value={input}
            onChange={e => setInput(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            aria-label="Edit campaign name"
          />
        ) : (
          <button
            className="border-2 border-gray-300 rounded-lg px-4 py-2 text-2xl font-bold bg-white hover:border-green-700 transition text-left w-[340px] max-w-full"
            style={{ outline: "none" }}
            onClick={() => setEditing(true)}
            aria-label="Edit campaign name"
            type="button"
          >
            {displayName}
          </button>
        )}
      </div>
      {/* Stepper */}
      <div className="w-full flex flex-col">
        {/* Progress bar */}
        <div className="w-full h-1 mb-2 bg-gray-100 rounded">
          <div
            className="h-1 bg-green-700 rounded transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        {/* Steps */}
        <div className="flex items-center w-full">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.label}>
              <div className="flex items-center gap-2">
                <span
                  className={`flex items-center justify-center rounded-full font-bold
                    ${i === step
                      ? "bg-green-700 text-white"
                      : "bg-gray-100 text-gray-400"
                    }`}
                  style={{
                    width: 36,
                    height: 36,
                    fontSize: 18,
                    fontFamily: "sans-serif",
                    userSelect: "none",
                  }}
                >
                  {i + 1}
                </span>
                <span
                  className={`text-lg font-medium ${
                    i === step ? "text-black" : "text-gray-400"
                  }`}
                  style={{ minWidth: 0, whiteSpace: "nowrap" }}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex-1 h-1 mx-2 bg-gray-100" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}