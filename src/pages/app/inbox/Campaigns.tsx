// ...[previous code above remains unchanged]...

                          onClick={e => {
                            e.stopPropagation();
                            // Placeholder for 3-dot menu action
                          }}
                          aria-label="More options"
                        >
                          <MoreVertical className="w-5 h-5 text-black" />
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )
        ) : (
          <div className="py-12 text-center text-gray-500">
            No templates yet.
          </div>
        )}
      </div>
    </div>
  );
}

// --- Main Export: Handles routing for campaign wizard steps ---
export default function CampaignsPageRoutes() {
  // Initial campaigns (moved from static export)
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: "1",
      title: "New Campaign 6/27/2025",
      message: "kk",
      date: new Date("2025-06-27T12:03:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
      name: "",
      createdAt: new Date("2025-06-27T12:03:00-06:00"),
    },
    {
      id: "2",
      title: "Sandeep Campaign 2025-04-02",
      message: "test 1",
      date: new Date("2025-04-02T07:47:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
      name: "",
      createdAt: new Date("2025-04-02T07:47:00-06:00"),
    },
    {
      id: "3",
      title: "Campaign from recipients",
      message: "Testing once more",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
      name: "",
      createdAt: new Date("2025-03-12T12:05:00-06:00"),
    },
    {
      id: "4",
      title: "New Campaign 3/12/2025",
      message: "Hello",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
      name: "",
      createdAt: new Date("2025-03-12T12:05:00-06:00"),
    },
    {
      id: "5",
      title: "Paused Campaign",
      message: "Paused message",
      date: new Date("2025-02-10T10:00:00-06:00"),
      status: "Paused",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
      name: "",
      createdAt: new Date("2025-02-10T10:00:00-06:00"),
    },
    {
      id: "6",
      title: "Scheduled Campaign",
      message: "Scheduled message",
      date: new Date("2025-02-15T10:00:00-06:00"),
      status: "Scheduled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
      name: "",
      createdAt: new Date("2025-02-15T10:00:00-06:00"),
    },
    {
      id: "7",
      title: "Sending Campaign",
      message: "Sending message",
      date: new Date("2025-02-16T10:00:00-06:00"),
      status: "Sending",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
      name: "",
      createdAt: new Date("2025-02-16T10:00:00-06:00"),
    },
    {
      id: "8",
      title: "Canceled Campaign",
      message: "Canceled message",
      date: new Date("2025-02-17T10:00:00-06:00"),
      status: "Canceled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
      name: "",
      createdAt: new Date("2025-02-17T10:00:00-06:00"),
    },
  ]);

  return (
    <Routes>
      <Route path="/" element={<CampaignsListPage campaigns={campaigns} setCampaigns={setCampaigns} />} />
      <Route path=":id/message" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="message" />} />
      <Route path=":id/recipients" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="recipients" />} />
      <Route path=":id/schedule" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="schedule" />} />
      <Route path=":id/review" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="review" />} />
      {/* Redirects for legacy or mistyped URLs */}
      <Route path="create/message" element={<Navigate to="/" replace />} />
      <Route path="create/recipients" element={<Navigate to="/" replace />} />
      <Route path="create/schedule" element={<Navigate to="/" replace />} />
      <Route path="create/review" element={<Navigate to="/" replace />} />
      <Route path="recipients" element={<Navigate to="/" replace />} />
      <Route path="schedule" element={<Navigate to="/" replace />} />
      <Route path="review" element={<Navigate to="/" replace />} />
    </Routes>
  );
}