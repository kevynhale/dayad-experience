import { InboxTable, INBOXES } from "@/components/InboxTable";

const Inboxes = () => (
  <div className="p-8 h-full w-full flex flex-col">
    <InboxTable inboxes={INBOXES} />
  </div>
);

export default Inboxes;