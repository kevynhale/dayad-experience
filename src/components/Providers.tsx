import React from "react";
import { AccountProvider } from "@/context/AccountContext";
import { UserProvider } from "@/context/UserContext";
import { SessionRecordingProvider } from "@/context/SessionRecordingContext";
import { DataCustomizationProvider } from "@/context/DataCustomizationContext";
import { CampaignProvider } from "@/context/CampaignContext";
import { EngageSettingsProvider } from "@/context/EngageSettingsContext";
import { ConversationProvider } from "@/context/ConversationContext";
import { InboxFilterProvider } from "@/context/InboxFilterContext";
import { CallProvider } from "@/providers/CallProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PrototypeProvider } from "@/context/PrototypeContext";
import { CallHistoryProvider } from "@/context/CallHistoryContext";

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AccountProvider>
          <UserProvider>
            <SessionRecordingProvider>
              <DataCustomizationProvider>
                <PrototypeProvider>
                  <CampaignProvider>
                    <EngageSettingsProvider>
                      <ConversationProvider>
                        <InboxFilterProvider>
                          <CallHistoryProvider>
                            <CallProvider>{children}</CallProvider>
                          </CallHistoryProvider>
                        </InboxFilterProvider>
                      </ConversationProvider>
                    </EngageSettingsProvider>
                  </CampaignProvider>
                </PrototypeProvider>
              </DataCustomizationProvider>
            </SessionRecordingProvider>
          </UserProvider>
        </AccountProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}