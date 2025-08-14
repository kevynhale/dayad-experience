{
      id: "4",
      title: "New Campaign 3/12/2025",
      message: "Hello",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
      name: undefined,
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
      name: undefined,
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
      name: undefined,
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
      name: undefined,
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
      name: undefined,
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