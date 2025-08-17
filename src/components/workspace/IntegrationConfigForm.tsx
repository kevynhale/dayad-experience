import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { IntegrationConfigField } from "@/data/workspaceIntegrationsModel";

type Props = {
  schema: IntegrationConfigField[];
  initialValues?: Record<string, any>;
  onSave?: (values: Record<string, any>) => void;
  buttonLabel?: string;
};

export function IntegrationConfigForm({ schema, initialValues = {}, onSave, buttonLabel = "Save Configuration" }: Props) {
  const [values, setValues] = useState<Record<string, any>>(initialValues);

  function handleChange(key: string, value: any) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (onSave) onSave(values);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {schema.map((field) => (
        <div key={field.key}>
          <label className="block text-sm font-medium mb-1" htmlFor={field.key}>
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {field.type === "string" && (
            <Input
              id={field.key}
              value={values[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.helpText}
            />
          )}
          {field.type === "number" && (
            <Input
              id={field.key}
              type="number"
              value={values[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.helpText}
            />
          )}
          {field.type === "boolean" && (
            <div className="flex items-center gap-2">
              <Switch
                id={field.key}
                checked={!!values[field.key]}
                onCheckedChange={(v) => handleChange(field.key, v)}
              />
              <span className="text-sm text-gray-600">{field.helpText}</span>
            </div>
          )}
          {field.type === "select" && field.options && (
            <Select
              value={values[field.key] || ""}
              onValueChange={(v) => handleChange(field.key, v)}
            >
              <SelectTrigger>
                <SelectValue placeholder={field.helpText || "Select..."} />
              </SelectTrigger>
              <SelectContent>
                {field.options.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          {field.helpText && field.type !== "boolean" && (
            <div className="text-xs text-gray-500 mt-1">{field.helpText}</div>
          )}
        </div>
      ))}
      <Button type="submit" className="bg-black text-white hover:bg-gray-900">
        {buttonLabel}
      </Button>
    </form>
  );
}