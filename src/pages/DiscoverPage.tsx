import { useState } from "react";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import { useApp } from "@/context/AppContext";
import RecipientCard from "@/components/RecipientCard";
import GiftCheckoutModal from "@/components/GiftCheckoutModal";
import { categories, countries } from "@/data/mockData";

export default function DiscoverPage() {
  const { assetRequests, getRecipient } = useApp();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"urgent" | "newest" | "progress">("urgent");

  const filtered = assetRequests
    .filter((ar) => {
      const recipient = getRecipient(ar.recipientId);
      if (!recipient) return false;
      const matchesSearch =
        ar.assetName.toLowerCase().includes(search.toLowerCase()) ||
        recipient.name.toLowerCase().includes(search.toLowerCase()) ||
        ar.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "all" || ar.category === selectedCategory;
      const matchesCountry = selectedCountry === "all" || recipient.country === selectedCountry;
      return matchesSearch && matchesCategory && matchesCountry;
    })
    .sort((a, b) => {
      if (sortBy === "urgent") {
        const urgencyOrder = { high: 0, medium: 1, low: 2 };
        return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
      }
      if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      const progressA = a.fundedAmount / a.targetAmount;
      const progressB = b.fundedAmount / b.targetAmount;
      return progressA - progressB;
    });

  return (
    <div className="min-h-screen bg-emerald-50/30">
      {/* Header */}
      <div className="bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-900">Discover Recipients</h1>
          <p className="text-emerald-600/70 mt-1 text-sm">Browse asset requests and make a direct impact.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search & Filters */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-4 mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, asset, or description..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-emerald-200 text-sm text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />
          </div>

          {/* Filter row */}
          <div className="flex flex-wrap gap-3 items-center">
            <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
            
            {/* Category filter */}
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === "all"
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCategory === cat.key
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  }`}
                >
                  {cat.icon} {cat.label.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Second filter row */}
          <div className="flex flex-wrap items-center gap-3">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedCountry("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCountry === "all"
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                All Countries
              </button>
              {countries.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCountry(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCountry === c
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="ml-auto flex items-center gap-2">
              <span className="text-xs text-emerald-500/70">Sort:</span>
              {["urgent", "newest", "progress"].map((s) => (
                <button
                  key={s}
                  onClick={() => setSortBy(s as typeof sortBy)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    sortBy === s
                      ? "bg-emerald-100 text-emerald-800"
                      : "text-emerald-500/70 hover:text-emerald-700"
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-emerald-600/60">No matching requests found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((ar) => (
              <RecipientCard key={ar.id} assetRequest={ar} />
            ))}
          </div>
        )}
      </div>

      <GiftCheckoutModal />
    </div>
  );
}