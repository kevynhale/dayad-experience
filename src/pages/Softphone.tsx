import React, { useState } from "react";
import { Phone } from "lucide-react";

const DIALPAD = [
  [
    { main: "1", sub: "" },
    { main: "2", sub: "ABC" },
    { main: "3", sub: "DEF" },
  ],
  [
    { main: "4", sub: "GHI" },
    { main: "5", sub: "JKL" },
    { main: "6", sub: "MNO" },
  ],
  [
    { main: "7", sub: "PQRS" },
    { main: "8", sub: "TUV" },
    { main: "9", sub: "WXYZ" },
  ],
  [
    { main: "*", sub: "" },
    { main: "0", sub: "+" },
    { main: "#", sub: "" },
  ],
];

const CALLING_FROM = "+1 438-700-6367";

export default function Softphone() {
  const [input, setInput] = useState("");

  function handleDial(num: string) {
    setInput((prev) => prev + num);
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#fafbfc]"
      style={{ minWidth: 0, minHeight: 0 }}
    >
      <div
        className="w-full max-w-xs mx-auto bg-white rounded-2xl shadow border border-gray-200 p-6"
        style={{ minWidth: 320, maxWidth: 340 }}
      >
        <h2 className="text-xl font-bold mb-4">Dial</h2>
        <input
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Enter a name or number"
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{ fontSize: 16 }}
        />
        <div className="mb-4 text-sm text-gray-700 font-medium flex items-center gap-2">
          <span>Calling from</span>
          <button
            className="font-semibold text-black px-1 py-0.5 rounded hover:bg-gray-100 flex items-center"
            style={{ fontSize: 15 }}
            type="button"
            tabIndex={0}
          >
            {CALLING_FROM}
            <svg width="16" height="16" fill="none" className="ml-1" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
        <div className="flex flex-col items-center mb-4">
          {DIALPAD.map((row, i) => (
            <div key={i} className="flex w-full justify-between mb-1">
              {row.map((btn, j) => (
                <button
                  key={btn.main}
                  className="flex flex-col items-center justify-center w-16 h-12 rounded text-black font-bold text-xl hover:bg-gray-100 transition"
                  style={{ minWidth: 0, minHeight: 0, fontWeight: 700 }}
                  onClick={() => handleDial(btn.main)}
                  type="button"
                  tabIndex={0}
                >
                  <span>{btn.main}</span>
                  {btn.sub && (
                    <span className="text-xs font-normal text-gray-500 -mt-1">{btn.sub}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center mt-2">
          <button
            className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-1"
            style={{ cursor: "not-allowed" }}
            disabled
            type="button"
            tabIndex={-1}
          >
            <Phone className="w-6 h-6 text-gray-400" />
          </button>
          <span className="text-base text-gray-500 font-medium">Call</span>
        </div>
      </div>
    </div>
  );
}