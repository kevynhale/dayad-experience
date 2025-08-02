import React from "react";

type StartNodeCardProps = {
  extension: string;
  number?: string | null;
};

export function StartNodeCard({ extension, number }: StartNodeCardProps) {
  return (
    <div
      className="absolute"
      style={{
        left: 8, // reduced from 32 to 8 for less padding from the node library
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
      }}
    >
      <div
        className="relative bg-white rounded-lg shadow-md border border-gray-200 px-3 py-3"
        style={{
          minWidth: 180,
          maxWidth: 220,
          minHeight: 70,
          boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
        }}
      >
        {/* Output circle */}
        <div
          className="absolute top-1/2 right-0 -mr-3"
          style={{
            transform: "translateY(-50%)",
            width: 18,
            height: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
          }}
        >
          <span
            className="block rounded-full border-2"
            style={{
              width: 12,
              height: 12,
              background: number ? "#3b82f6" : "#22c55e",
              borderColor: number ? "#3b82f6" : "#22c55e",
            }}
          />
        </div>
        <div>
          <div className="font-semibold text-xs mb-1">Start here</div>
          <div className="text-gray-700 text-xs mb-2 leading-snug">
            Your dial plan starts here.
          </div>
          {number ? (
            <div className="text-xs text-gray-900">
              <span className="font-bold">#{extension}</span>
              {" "}
              <span className="text-gray-700">({number})</span>
            </div>
          ) : (
            <div className="text-xs text-gray-900">
              <span className="font-bold">#{extension}</span>
              {" "}
              <span className="text-gray-700">
                No phone number assigned.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}