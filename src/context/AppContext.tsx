import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Role, User, AssetRequest, Recipient, ImpactMilestone, Contribution } from "@/types";
import { mockUsers, mockRecipients, mockAssetRequests, mockMilestones, mockContributions, mockAgents } from "@/data/mockData";

interface AppState {
  user: User;
  role: Role;
  recipients: Recipient[];
  assetRequests: AssetRequest[];
  milestones: ImpactMilestone[];
  contributions: Contribution[];
  selectedAssetRequest: AssetRequest | null;
  isCheckoutOpen: boolean;
  isAgentModalOpen: boolean;
  isNavOpen: boolean;
  onboardingStep: number;
  setRole: (role: Role) => void;
  setSelectedAssetRequest: (req: AssetRequest | null) => void;
  setCheckoutOpen: (open: boolean) => void;
  setAgentModalOpen: (open: boolean) => void;
  setNavOpen: (open: boolean) => void;
  setOnboardingStep: (step: number) => void;
  contribute: (assetRequestId: string, amount: number, message?: string, anonymous?: boolean) => void;
  getAssetRequest: (id: string) => AssetRequest | undefined;
  getRecipient: (id: string) => Recipient | undefined;
  getMilestones: (assetRequestId: string) => ImpactMilestone[];
  getContributions: (assetRequestId: string) => Contribution[];
  getAgentByRecipient: (recipientId: string) => typeof mockAgents[0] | undefined;
  fundingProgress: (target: number, funded: number) => number;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User>(mockUsers[0]);
  const [role, setRole] = useState<Role>("sponsor");
  const [assetRequests, setAssetRequests] = useState<AssetRequest[]>(mockAssetRequests);
  const [contributions, setContributions] = useState<Contribution[]>(mockContributions);
  const [selectedAssetRequest, setSelectedAssetRequest] = useState<AssetRequest | null>(null);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [isAgentModalOpen, setAgentModalOpen] = useState(false);
  const [isNavOpen, setNavOpen] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);

  const recipients = mockRecipients;
  const milestones = mockMilestones;

  const contribute = useCallback((assetRequestId: string, amount: number, message?: string, anonymous?: boolean) => {
    const newContribution: Contribution = {
      id: `c${Date.now()}`,
      assetRequestId,
      sponsorId: user.id,
      amount,
      message,
      date: new Date().toISOString().split("T")[0],
      anonymous: anonymous ?? false,
    };
    setContributions((prev) => [newContribution, ...prev]);
    setAssetRequests((prev) =>
      prev.map((ar) =>
        ar.id === assetRequestId ? { ...ar, fundedAmount: ar.fundedAmount + amount } : ar
      )
    );
  }, [user.id]);

  const getAssetRequest = (id: string) => assetRequests.find((ar) => ar.id === id);
  const getRecipient = (id: string) => recipients.find((r) => r.id === id);
  const getMilestones = (assetRequestId: string) => milestones.filter((m) => m.assetRequestId === assetRequestId);
  const getContributions = (assetRequestId: string) => contributions.filter((c) => c.assetRequestId === assetRequestId);
  const getAgentByRecipient = (recipientId: string) => {
    const recipient = recipients.find((r) => r.id === recipientId);
    return recipient?.agentId ? mockAgents.find((a) => a.id === recipient.agentId) : undefined;
  };
  const fundingProgress = (target: number, funded: number) => Math.min(Math.round((funded / target) * 100), 100);

  return (
    <AppContext.Provider
      value={{
        user, role, setRole, recipients, assetRequests, milestones, contributions,
        selectedAssetRequest, setSelectedAssetRequest, isCheckoutOpen, setCheckoutOpen,
        isAgentModalOpen, setAgentModalOpen, isNavOpen, setNavOpen, onboardingStep, setOnboardingStep,
        contribute, getAssetRequest, getRecipient, getMilestones, getContributions, getAgentByRecipient, fundingProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}