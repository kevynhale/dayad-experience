import { InboxTable, INBOXES } from "@/components/InboxTable";

const Inboxes = ({ onOpenTablePanel }: { onOpenTablePanel?: (props: any) => void }) => (
  <div className="p-8 h-full w-full flex flex-col">
    <InboxTable inboxes={INBOXES} onOpenTablePanel={onOpenTablePanel} />
  </div>
);

export default Inboxes;