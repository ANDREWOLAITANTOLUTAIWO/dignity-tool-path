import { BadgeCheck, Package, DollarSign, Clock, HeartHandshake } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockAssetRequests } from "@/data/mockData";

export default function RecipientDashboardPage() {
  const { role, fundingProgress } = useApp();

  // For demo, show first recipient's view
  const myRequests = mockAssetRequests.filter((ar) => ar.recipientId === "r1");

  const stats = {
    totalFunded: myRequests.filter((r) => r.status === "funded" || r.status === "dispatched").length,
    pendingRequests: myRequests.filter((r) => r.status === "pending").length,
    totalRaised: myRequests.reduce((sum, r) => sum + r.fundedAmount, 0),
    deliveryProgress: myRequests.filter((r) => r.status === "delivered").length,
  };

  return (
    <div className="min-h-screen bg-emerald-50/30">
      <div className="bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-emerald-900">My Dashboard</h1>
          <p className="text-emerald-600/70 text-sm mt-1">Track your asset requests and impact journey.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Package, label: "Total Requests", value: myRequests.length },
            { icon: DollarSign, label: "Total Raised", value: `$${stats.totalRaised}` },
            { icon: Clock, label: "Pending", value: stats.pendingRequests },
            { icon: BadgeCheck, label: "Funded", value: stats.totalFunded },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-emerald-600" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-emerald-900">{stat.value}</div>
                <div className="text-xs text-emerald-600/60">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* My Asset Requests */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-5">
          <h3 className="font-semibold text-emerald-900 mb-4">My Asset Requests</h3>
          {myRequests.length === 0 ? (
            <div className="text-center py-8">
              <HeartHandshake className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
              <p className="text-sm text-emerald-600/60">No asset requests yet. Connect with an agent to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {myRequests.map((ar) => {
                const progress = fundingProgress(ar.targetAmount, ar.fundedAmount);
                const statusLabels = { pending: "Funding", funded: "Purchasing", dispatched: "Shipping", delivered: "Delivered" };
                return (
                  <div key={ar.id} className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-emerald-900 text-sm">{ar.assetName}</h4>
                        <p className="text-xs text-emerald-600/70">{ar.vendorName} — {ar.vendorLocation}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-100 text-emerald-700">
                        {statusLabels[ar.status]}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-emerald-700 font-medium">${ar.fundedAmount} raised</span>
                      <span className="text-emerald-500/70">${ar.targetAmount} goal</span>
                    </div>
                    <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="text-xs text-emerald-600/60 mt-1">{progress}% funded</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Need Help */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-5">
          <h3 className="font-semibold text-emerald-900 mb-2">Need Help?</h3>
          <p className="text-sm text-emerald-600/70 mb-3">
            Connect with a local agent who can help you submit an asset request and guide you through the process.
          </p>
          <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-all">
            Find an Agent Near Me
          </button>
        </div>
      </div>
    </div>
  );
}