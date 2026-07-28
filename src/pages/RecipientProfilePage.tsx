import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BadgeCheck, MapPin, Users, HeartHandshake, DollarSign, Package } from "lucide-react";
import { useApp } from "@/context/AppContext";
import ImpactJourneyFeed from "@/components/ImpactJourneyFeed";
import { mockVendorBreakdowns } from "@/data/mockData";

export default function RecipientProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { getRecipient, assetRequests, fundingProgress, contributions, setSelectedAssetRequest, setCheckoutOpen } = useApp();

  const recipient = getRecipient(id || "");
  const assetRequest = assetRequests.find((ar) => ar.recipientId === id);
  const recipientContributions = contributions.filter((c) => {
    const ar = assetRequests.find((a) => a.id === c.assetRequestId);
    return ar?.recipientId === id;
  });

  if (!recipient || !assetRequest) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50/30">
        <div className="text-center">
          <p className="text-emerald-600/60">Recipient not found.</p>
          <Link to="/discover" className="text-emerald-600 font-medium mt-2 inline-block">Back to discover</Link>
        </div>
      </div>
    );
  }

  const progress = fundingProgress(assetRequest.targetAmount, assetRequest.fundedAmount);
  const breakdown = mockVendorBreakdowns[assetRequest.id] || [];
  const remaining = assetRequest.targetAmount - assetRequest.fundedAmount;
  const isFullyFunded = assetRequest.fundedAmount >= assetRequest.targetAmount;

  const handleContribute = () => {
    setSelectedAssetRequest(assetRequest);
    setCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-emerald-50/30">
      {/* Back nav */}
      <div className="bg-white border-b border-emerald-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <Link to="/discover" className="inline-flex items-center gap-1.5 text-sm text-emerald-600 hover:text-emerald-800">
            <ArrowLeft className="w-4 h-4" />
            Back to Discover
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile card */}
            <div className="bg-white rounded-2xl border border-emerald-100 p-6">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <img src={recipient.photo} alt={recipient.name} className="w-16 h-16 rounded-full object-cover bg-emerald-100" />
                  {recipient.verified && (
                    <BadgeCheck className="absolute -bottom-0.5 -right-0.5 w-5 h-5 text-emerald-500 bg-white rounded-full" />
                  )}
                </div>
                <div className="flex-1">
                  <h1 className="text-xl font-bold text-emerald-900">{recipient.name}</h1>
                  <div className="flex items-center gap-1 text-sm text-emerald-600/70 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {recipient.location}
                  </div>
                  <p className="text-sm text-emerald-600/70 mt-1">{recipient.occupation}</p>
                </div>
              </div>
              <p className="text-sm text-emerald-700/80 mt-4 leading-relaxed">{recipient.story}</p>
              <div className="flex items-center gap-4 mt-4 text-xs text-emerald-500/70">
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Family of {recipient.familySize}</span>
                <span className="flex items-center gap-1"><BadgeCheck className="w-3 h-3" /> Verified</span>
              </div>
            </div>

            {/* Asset Request */}
            <div className="bg-white rounded-2xl border border-emerald-100 p-6">
              <h2 className="font-semibold text-emerald-900 mb-4">Asset Request</h2>
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-medium text-emerald-500 uppercase tracking-wider">{assetRequest.category}</span>
              </div>
              <h3 className="text-lg font-bold text-emerald-800">{assetRequest.assetName}</h3>
              <p className="text-sm text-emerald-700/70 mt-2">{assetRequest.description}</p>

              <div className="mt-4 bg-emerald-50 rounded-xl p-4">
                <p className="text-xs text-emerald-600 font-medium mb-1">Impact Projection</p>
                <p className="text-sm text-emerald-800">{assetRequest.impactProjection}</p>
              </div>

              {/* Vendor Breakdown */}
              <div className="mt-4">
                <h4 className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2">Vendor Breakdown</h4>
                <div className="space-y-1.5">
                  {breakdown.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-emerald-700">{item.item}</span>
                      <span className="font-medium text-emerald-900">${item.cost}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-sm border-t border-emerald-100 pt-1.5 mt-1.5">
                    <span className="font-semibold text-emerald-800">Total</span>
                    <span className="font-bold text-emerald-900">${assetRequest.targetAmount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Journey */}
            <div className="bg-white rounded-2xl border border-emerald-100 p-6">
              <h2 className="font-semibold text-emerald-900 mb-4">Impact Journey</h2>
              <ImpactJourneyFeed assetRequestId={assetRequest.id} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Funding Card */}
            <div className="bg-white rounded-2xl border border-emerald-100 p-6 sticky top-24">
              <h3 className="font-semibold text-emerald-900 mb-3">Funding Progress</h3>
              <div className="text-3xl font-bold text-emerald-800">${assetRequest.fundedAmount.toLocaleString()}</div>
              <div className="text-sm text-emerald-600/70">raised of ${assetRequest.targetAmount.toLocaleString()} goal</div>
              
              <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden mt-3">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-xs text-emerald-600/60 mt-1">{progress}% funded</div>

              {!isFullyFunded ? (
                <button
                  onClick={handleContribute}
                  className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all"
                >
                  <HeartHandshake className="w-4 h-4" />
                  Contribute ${remaining > 0 ? `$${remaining}` : ""}
                </button>
              ) : (
                <div className="mt-4 px-4 py-3 rounded-xl bg-emerald-100 text-emerald-800 text-sm font-semibold text-center">
                  Fully Funded! 🎉
                </div>
              )}

              <div className="mt-4 space-y-2">
                <h4 className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Recent Contributions</h4>
                {recipientContributions.slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center gap-2 text-sm">
                    <DollarSign className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-700">
                      {c.anonymous ? "Anonymous" : "A sponsor"} contributed <strong>${c.amount}</strong>
                    </span>
                  </div>
                ))}
                {recipientContributions.length === 0 && (
                  <p className="text-xs text-emerald-500/60">Be the first to contribute!</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}