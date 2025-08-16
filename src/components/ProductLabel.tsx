import React from "react";
import { PhoneProductIcon } from "./icons/products/PhoneProductIcon";
import { CustomerEngagementProductIcon } from "./icons/products/CustomerEngagementProductIcon";
import { MeetingsProductIcon } from "./icons/products/MeetingsProductIcon";
import { AnalyticsProductIcon } from "./icons/products/AnalyticsProductIcon";
import { IntegrationsProductIcon } from "./icons/products/IntegrationsProductIcon";
import { AttendantConsoleProductIcon } from "./icons/products/AttendantConsoleProductIcon";
import { AutomotiveIntegrationsProductIcon } from "./icons/products/AutomotiveIntegrationsProductIcon";
import { AiReceptionistProductIcon } from "./icons/products/AiReceptionistProductIcon";
import { WebinarsProductIcon } from "./icons/products/WebinarsProductIcon";
import { ContactCenterProductIcon } from "./icons/products/ContactCenterProductIcon";

export type Product = 
  | "Phone"
  | "Customer Engagement Pro"
  | "Customer Engagement Standard"
  | "Meetings"
  | "Advanced Reporting and Analytics"
  | "Integrations"
  | "Attendant Console"
  | "Automotive Integrations"
  | "AI Receptionist"
  | "GoTo Webinar"
  | "Contact Center Complete";

export const productDetails: Record<Product, {
  title: string;
  description: string;
  color: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}> = {
  "Phone": {
    title: "Phone",
    description: "Cloud calls on any device.",
    color: "#00aa6e",
    icon: PhoneProductIcon,
  },
  "Customer Engagement Pro": {
    title: "Customer Engagement Pro",
    description: "Multi-channel shared inbox and pro SMS campaigns.",
    color: "#00c0f3",
    icon: CustomerEngagementProductIcon,
  },
  "Customer Engagement Standard": {
    title: "Customer Engagement Standard",
    description: "Multi-channel shared inbox and pro SMS campaigns.",
    color: "#00c0f3",
    icon: CustomerEngagementProductIcon,
  },
  "Meetings": {
    title: "Meetings",
    description: "Online meetings on any device.",
    color: "#f68d2e",
    icon: MeetingsProductIcon,
  },
  "Advanced Reporting and Analytics": {
    title: "Advanced Reporting and Analytics",
    description: "Detailed conversation metrics",
    color: "#000000",
    icon: AnalyticsProductIcon,
  },
  "Integrations": {
    title: "Integrations",
    description: "Workflow automations",
    color: "#000000",
    icon: IntegrationsProductIcon,
  },
  "Attendant Console": {
    title: "Attendant Console",
    description: "Call Management in one simple view",
    color: "#356799",
    icon: AttendantConsoleProductIcon,
  },
  "Automotive Integrations": {
    title: "Automotive Integrations",
    description: "Workflow automations",
    color: "#000000",
    icon: AutomotiveIntegrationsProductIcon,
  },
  "AI Receptionist": {
    title: "AI Receptionist",
    description: "AI-powered call routing",
    color: "#000000",
    icon: AiReceptionistProductIcon,
  },
  "GoTo Webinar": {
    title: "GoTo Webinar",
    description: "Easily host engaging events",
    color: "#00c0f3",
    icon: WebinarsProductIcon,
  },
  "Contact Center Complete": {
    title: "Contact Center Complete",
    description: "Multi-channel shared inbox and pro SMS campaigns.",
    color: "#00c0f3",
    icon: ContactCenterProductIcon,
  },
};

type ProductLabelProps = {
  product: Product;
  inUseCount?: number;
};

export function ProductLabel({ product, inUseCount }: ProductLabelProps) {
  const details = productDetails[product];
  const Icon = details.icon;

  return (
    <div className="flex items-center gap-3">
      <div
        className="w-6 h-6 rounded-[4px] flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: details.color }}
      >
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div>
        <div className="text-sm">
          {details.title}
          {inUseCount !== undefined && (
            <span className="text-gray-500 ml-2">({inUseCount} in use)</span>
          )}
        </div>
        <div className="text-xs text-gray-500">{details.description}</div>
      </div>
    </div>
  );
}