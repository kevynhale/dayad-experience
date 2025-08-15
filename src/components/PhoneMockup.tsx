import React from "react";

type PhoneMockupProps = {
  lines: string[];
  response?: string;
  confirmation?: string;
};

export function PhoneMockup({ lines, response, confirmation }: PhoneMockupProps) {
  return (
    <div className="sticky top-24">
      <div className="relative mx-auto border-black bg-black border-[8px] rounded-[2.5rem] h-[520px] w-[260px] shadow-xl">
        <div className="w-[120px] h-[18px] bg-black top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
        <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white">
          <div className="px-2 py-4 flex flex-col space-y-2 h-full">
            <div className="flex justify-start">
              <div className="bg-gray-100 text-black p-2 rounded-lg max-w-[80%] text-sm">
                {lines.map((line, i) => <p key={i}>{line}</p>)}
              </div>
            </div>
            {response && (
              <div className="flex justify-end">
                <div className="bg-blue-500 text-white p-2 rounded-lg max-w-[80%] text-sm">
                  <p>{response}</p>
                </div>
              </div>
            )}
            {confirmation && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-black p-2 rounded-lg max-w-[80%] text-sm">
                  <p>{confirmation}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}