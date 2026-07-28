import { BadgeCheck, MapPin, Clock, Users, ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { AssetRequest } from "@/types";

interface RecipientCardProps {
  assetRequest: AssetRequest;
}

export default function RecipientCard({ assetRequest }: RecipientCardProps) {
  const { getRecipient, fundingProgress, setSelectedAssetRequest, setCheckoutOpen } = useApp();
  const recipient = getRecipient(assetRequest.recipientId);
  const progress = fundingProgress(assetRequest.targetAmount, assetRequest.fundedAmount);

  if (!recipient) return null;

  const urgencyColors = {
    low: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-rose-100 text-rose-700",
  };

  const statusColors = {
    pending: "bg-emerald-100 text-emerald-700",
    funded: "bg-blue-100 text-blue-700",
    dispatched: "bg-purple-100 text-purple-700",
    delivered: "bg-emerald-100 text-emerald-700",
  };

  const handleContribute = () => {
    setSelectedAssetRequest(assetRequest);
    setCheckoutOpen(true);
  };

  return (
    <div className="group bg-white rounded-2xl border border-emerald-100 overflow-hidden hover:shadow-xl hover:shadow-emerald-100/50 hover:border-emerald-200 transition-all duration-300">
      {/* Header */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={recipient.photo}
                alt={recipient.name}
                className="w-12 h-12 rounded-full object-cover bg-emerald-100"
              />
              {recipient.verified && (
                <BadgeCheck className="absolute -bottom-0.5 -right-0.5 w-4 h-4 text-emerald-500 bg-white rounded-full" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-emerald-900 text-sm">{recipient.name}</h3>
              <div className="flex items-center gap-1 text-xs text-emerald-600/70">
                <MapPin className="w-3 h-3" />
                {recipient.location}
              </div>
            </div>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${urgencyColors[assetRequest.urgency]}`}>
            {assetRequest.urgency}
          </span>
        </div>
      </div>

      {/* Asset info */}
      <div className="px-5 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-emerald-500 uppercase tracking-wider">{assetRequest.category}</span>
        </div>
        <h4 className="font-semibold text-emerald-800 text-base leading-snug">{assetRequest.assetName}</h4>
        <p className="text-sm text-emerald-600/70 mt-1 line-clamp-2">{assetRequest.description}</p>
      </div>

      {/* Funding bar */}
      <div className="px-5 pb-3">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-emerald-700 font-medium">${assetRequest.fundedAmount.toLocaleString()} raised</span>
          <span className="text-emerald-500/70">${assetRequest.targetAmount.toLocaleString()} goal</span>
        </div>
        <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs text-emerald-600/60">{progress}% funded</span>
          <div className="flex items-center gap-1 text-xs text-emerald-600/60">
            <Users className="w-3 h-3" />
            {recipient.familySize} family
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 pt-0">
        <button
          onClick={handleContribute}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-all"
        >
          Contribute
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}