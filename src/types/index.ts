export type Role = "sponsor" | "recipient" | "agent";

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: Role;
  country: string;
  bio?: string;
}

export interface Recipient {
  id: string;
  name: string;
  age: number;
  location: string;
  country: string;
  photo: string;
  story: string;
  occupation: string;
  familySize: number;
  verified: boolean;
  agentId?: string;
}

export interface AssetRequest {
  id: string;
  recipientId: string;
  assetName: string;
  category: AssetCategory;
  description: string;
  targetAmount: number;
  fundedAmount: number;
  vendorName: string;
  vendorLocation: string;
  urgency: "low" | "medium" | "high";
  status: "pending" | "funded" | "dispatched" | "delivered";
  createdAt: string;
  imageUrl: string;
  impactProjection: string;
}

export type AssetCategory =
  | "sewing"
  | "tech"
  | "cooking"
  | "agriculture"
  | "transport"
  | "health"
  | "education"
  | "crafts";

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  region: string;
  country: string;
  recipientsServed: number;
  joinDate: string;
  verified: boolean;
}

export interface ImpactMilestone {
  id: string;
  assetRequestId: string;
  recipientId: string;
  type: "photo" | "receipt" | "story" | "milestone";
  title: string;
  description: string;
  imageUrl?: string;
  date: string;
  likes: number;
}

export interface Contribution {
  id: string;
  assetRequestId: string;
  sponsorId: string;
  amount: number;
  message?: string;
  date: string;
  anonymous: boolean;
}

export interface VendorBreakdown {
  item: string;
  cost: number;
  notes: string;
}