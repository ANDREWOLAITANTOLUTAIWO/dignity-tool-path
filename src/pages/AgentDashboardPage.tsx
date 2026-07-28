import { useState } from "react";
import { Users, MapPin, BadgeCheck, HeartHandshake, TrendingUp, DollarSign, Package } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockAgents } from "@/data/mockData";

export default function AgentDashboardPage() {
  const { role } = useApp();
  const [activeAgent] = useState(mockAgents[0]);

  const agentStats = {
    activeRequests: 3,
    fundedThisMonth: 2,
    totalRaised: 1240,
    pendingVerifications: 1,
  };

  return (
    <div className="min-h-screen bg-emerald-50/30">
      <div className="bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-emerald-900">Agent Dashboard</h1>
          <p className="text-emerald-600/70 text-sm mt-1">Manage your community recipients and track impact.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Agent Profile Card */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-5">
          <div className="flex items-center gap-4">
            <img src={activeAgent.avatar} alt={activeAgent.name} className="w-14 h-14 rounded-full bg-emerald-100" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-emerald-900">{activeAgent.name}</h2>
                {activeAgent.verified && <BadgeCheck className="w-4 h-4 text-emerald-500" />}
              </div>
              <div className="flex items-center gap-1 text-sm text-emerald-600/70">
                <MapPin className="w-3.5 h-3.5" />
                {activeAgent.region}, {activeAgent.country}
              </div>
              <div className="flex items-center gap-3 mt-2 text-xs text-emerald-500/70">
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {activeAgent.recipientsServed} served</span>
                <span>Joined {activeAgent.joinDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Package, label: "Active Requests", value: agentStats.activeRequests, color: "emerald" },
            { icon: TrendingUp, label: "Funded This Month", value: agentStats.fundedThisMonth, color: "blue" },
            { icon: DollarSign, label: "Total Raised", value: `$${agentStats.totalRaised}`, color: "amber" },
            { icon: BadgeCheck, label: "Pending Verifications", value: agentStats.pendingVerifications, color: "rose" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 text-${stat.color}-600`} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-emerald-900">{stat.value}</div>
                <div className="text-xs text-emerald-600/60">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-5">
          <h3 className="font-semibold text-emerald-900 mb-3">Quick Actions</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-emerald-200 text-emerald-700 text-sm font-medium hover:bg-emerald-50 transition-all">
              <Users className="w-4 h-4" />
              Register a Recipient
            </button>
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-emerald-200 text-emerald-700 text-sm font-medium hover:bg-emerald-50 transition-all">
              <Package className="w-4 h-4" />
              Update Asset Status
            </button>
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-emerald-200 text-emerald-700 text-sm font-medium hover:bg-emerald-50 transition-all">
              <HeartHandshake className="w-4 h-4" />
              Share Impact Update
            </button>
          </div>
        </div>

        {/* My Recipients */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-5">
          <h3 className="font-semibold text-emerald-900 mb-4">My Recipients</h3>
          <div className="space-y-3">
            {[
              { name: "Amara Okafor", asset: "Sewing Machine", progress: "72%", status: "In Progress" },
              { name: "Maria Hernandez", asset: "Blender & Mixer", progress: "100%", status: "Delivered" },
            ].map((r) => (
              <div key={r.name} className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/50">
                <div>
                  <p className="text-sm font-medium text-emerald-900">{r.name}</p>
                  <p className="text-xs text-emerald-600/70">{r.asset}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-emerald-800">{r.progress}</p>
                  <p className="text-xs text-emerald-500/70">{r.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}