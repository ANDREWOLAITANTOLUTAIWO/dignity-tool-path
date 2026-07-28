import { ArrowRight, Sparkles, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-emerald-400/40 rounded-full" />
        <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-emerald-400/30 rounded-full" />
        <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-emerald-500/40 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Social Asset Empowerment
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-900 leading-tight tracking-tight">
            Dignity Through{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
              Opportunity
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-emerald-700/80 max-w-2xl mx-auto leading-relaxed">
            SeedGlow connects sponsors with talented individuals who need a specific asset to launch or grow their livelihood. 
            No cash — just targeted, transparent funding for the tools that unlock potential.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/discover"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 hover:shadow-emerald-300"
            >
              <HeartHandshake className="w-4 h-4" />
              Explore Recipients
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/discover"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-200 text-emerald-700 font-semibold text-sm hover:bg-emerald-50 transition-all"
            >
              Learn How It Works
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: "47", label: "Assets Funded" },
              { value: "$12.4K", label: "Raised" },
              { value: "100%", label: "Transparent" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-emerald-800">{stat.value}</div>
                <div className="text-xs sm:text-sm text-emerald-600/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}