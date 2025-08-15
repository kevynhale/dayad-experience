import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const LanguageSettings = () => (
  <div className="p-8 max-w-3xl">
    <h1 className="text-3xl font-bold mb-2">Language</h1>
    <p className="text-lg text-gray-600 mb-8">Pick what language you see app-wide.</p>
    
    <Select defaultValue="en-us">
      <SelectTrigger className="w-[280px]">
        <SelectValue placeholder="Select a language" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en-us">English (USA)</SelectItem>
        <SelectItem value="en-gb">English (UK)</SelectItem>
        <SelectItem value="es-es">Español (España)</SelectItem>
      </SelectContent>
    </Select>
  </div>
);
export default LanguageSettings;