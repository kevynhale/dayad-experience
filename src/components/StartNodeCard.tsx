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
        left: 32,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
      }}
    >
      <div
        className="relative bg-white rounded-lg shadow-md border border-gray-200 px-6 py-5"
        style={{
          minWidth: 320,
          maxWidth: 360,
          minHeight: 140,
          boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
        }}
      >
        {/* Output circle */}
        <div
          className="absolute top-1/2 right-0 -mr-4"
          style={{
            transform: "translateY(-50%)",
            width: 24,
            height: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
          }}
        >
          <span
            className="block rounded-full border-2"
            style={{
              width: 16,
              height: 16,
              background: number ? "#3b82f6" : "#22c55e",
              borderColor: number ? "#3b82f6" : "#22c55e",
            }}
          />
        </div>
        <div>
          <div className="font-bold text-lg mb-2">Start here</div>
          <div className="text-gray-700 text-sm mb-4">
            Your dial plan starts here. Select the circle and drag the arrow to your next node to get started.
          </div>
          {number ? (
            <div className="text-sm text-gray-900">
              <span className="font-bold">#{extension}</span>
              {" - "}
              <span className="text-gray-700">({number})</span>
            </div>
          ) : (
            <div className="text-sm text-gray-900">
              <span className="font-bold">#{extension}</span>
              {" - "}
              <span className="text-gray-700">
                No phone number assigned to this extension. Assign a phone number or route to it from another dial plan.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}