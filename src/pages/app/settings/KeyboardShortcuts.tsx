import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Shortcut = ({ label, keys }: { label: string, keys: string }) => (
  <div className="flex justify-between items-center py-2">
    <span>{label}</span>
    <div className="px-2 py-1 bg-gray-100 border border-gray-200 rounded-md text-sm font-mono">{keys}</div>
  </div>
);

const KeyboardShortcutsSettings = () => (
  <div className="p-8 max-w-3xl">
    <h1 className="text-3xl font-bold mb-2">Keyboard shortcuts</h1>
    <p className="text-lg text-gray-600 mb-8">Use these quick keystrokes to carry out common actions in your daily work</p>

    <h2 className="text-2xl font-semibold mb-2">Assigned shortcuts</h2>
    <p className="text-base text-gray-600 mb-6">Edit your keyboard shortcuts to make them more convenient. You can also add global shortcuts that work even when GoTo is in the background.</p>

    <div className="border border-gray-200 rounded-lg p-6">
      <Accordion type="multiple" defaultValue={["main", "notifications"]}>
        <AccordionItem value="main">
          <AccordionTrigger className="text-lg font-semibold">Main Shortcuts</AccordionTrigger>
          <AccordionContent>
            <Shortcut label="Toggle mute" keys="⇧⌘M" />
            <Shortcut label="Hang up call" keys="⌘@" />
            <Shortcut label="Open softphone" keys="⇧⌘1" />
            <Shortcut label="Open settings" keys="⌘," />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="notifications">
          <AccordionTrigger className="text-lg font-semibold">Call notifications</AccordionTrigger>
          <AccordionContent>
            <Shortcut label="Answer a call" keys="⇧⌘A" />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </div>
);
export default KeyboardShortcutsSettings;