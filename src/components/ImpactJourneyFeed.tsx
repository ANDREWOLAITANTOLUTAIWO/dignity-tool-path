import { Heart, MessageCircle, Calendar, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { ImpactMilestone } from "@/types";

interface ImpactJourneyFeedProps {
  assetRequestId: string;
  compact?: boolean;
}

export default function ImpactJourneyFeed({ assetRequestId, compact }: ImpactJourneyFeedProps) {
  const { getMilestones, getRecipient } = useApp();
  const milestones = getMilestones(assetRequestId);

  if (milestones.length === 0) {
    return (
      <div className="text-center py-8">
        <Heart className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
        <p className="text-sm text-emerald-600/60">No updates yet. Check back after the asset is funded!</p>
      </div>
    );
  }

  const typeIcons = {
    photo: "📸",
    receipt: "🧾",
    story: "📝",
    milestone: "🏆",
  };

  const displayMilestones = compact ? milestones.slice(0, 3) : milestones;

  return (
    <div className="space-y-4">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-emerald-200" />

        <div className="space-y-5">
          {displayMilestones.map((milestone, idx) => (
            <MilestoneItem key={milestone.id} milestone={milestone} index={idx} />
          ))}
        </div>
      </div>

      {compact && milestones.length > 3 && (
        <p className="text-center text-xs text-emerald-500 font-medium">
          +{milestones.length - 3} more updates
        </p>
      )}
    </div>
  );
}

function MilestoneItem({ milestone, index }: { milestone: ImpactMilestone; index: number }) {
  return (
    <div className="relative flex gap-4">
      {/* Timeline dot */}
      <div className="relative z-10 flex-shrink-0 w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-sm">
        {milestone.type === "photo" ? "📸" : milestone.type === "receipt" ? "🧾" : milestone.type === "story" ? "📝" : "🏆"}
      </div>

      {/* Content */}
      <div className="flex-1 bg-white rounded-xl border border-emerald-100 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-semibold text-emerald-800 text-sm">{milestone.title}</h4>
            <p className="text-xs text-emerald-600/70 mt-0.5">{milestone.description}</p>
          </div>
        </div>

        {milestone.imageUrl && (
          <div className="mt-3 rounded-lg overflow-hidden bg-emerald-50">
            <img src={milestone.imageUrl} alt={milestone.title} className="w-full h-28 object-cover" />
          </div>
        )}

        <div className="flex items-center gap-3 mt-3 text-xs text-emerald-500/70">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {milestone.date}
          </span>
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" />
            {milestone.likes}
          </span>
        </div>
      </div>
    </div>
  );
}