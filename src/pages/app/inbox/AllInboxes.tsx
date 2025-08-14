import { InboxListView } from "@/components/InboxListView";

// Demo/mock data for All Inboxes
const demoInboxes = [
  {
    id: 1,
    name: "Support",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    lastMessage: "Can you help me with my order?",
    time: "2:14 PM",
    unread: 2,
  },
  {
    id: 2,
    name: "Sales",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    lastMessage: "Let's schedule a call for tomorrow.",
    time: "1:02 PM",
    unread: 0,
  },
  {
    id: 3,
    name: "VIP Clients",
    avatar: "",
    lastMessage: "Thank you for the quick response.",
    time: "12:45 PM",
    unread: 1,
  },
  {
    id: 4,
    name: "General Inquiries",
    avatar: "",
    lastMessage: "Is there a discount for bulk orders?",
    time: "11:30 AM",
    unread: 0,
  },
  {
    id: 5,
    name: "Product Feedback",
    avatar: "",
    lastMessage: "The new update is fantastic!",
    time: "10:10 AM",
    unread: 0,
  },
];

const filterOptions = ["All", "Unread", "Mentioned", "Muted"];

const AllInboxes = () => (
  <InboxListView
    title="All Inboxes"
    items={demoInboxes}
    searchPlaceholder="Search inboxes"
    filterLabel="Filter"
    filterOptions={filterOptions}
    activeFilter={filterOptions[0]}
    onFilterChange={() => {}}
    emptyText="No inboxes found."
  />
);

export default AllInboxes;