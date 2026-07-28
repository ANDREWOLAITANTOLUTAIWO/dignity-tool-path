import Hero from "@/components/Hero";
import { HeartHandshake, Shield, Eye, Users, ArrowRight, CircleCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Hero />

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900">How It Works</h2>
            <p className="mt-3 text-emerald-700/70 max-w-xl mx-auto">
              A simple, transparent process that puts dignity first.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Recipients Apply",
                desc: "Local agents identify talented individuals and submit their asset requests with vendor quotes and impact projections.",
                icon: Users,
              },
              {
                step: "02",
                title: "Sponsors Choose",
                desc: "Browse verified requests, read personal stories, and contribute directly to the specific asset that speaks to you.",
                icon: Eye,
              },
              {
                step: "03",
                title: "Assets Are Delivered",
                desc: "Funds go directly to vendors. We track delivery, share photos, and report the real impact of every contribution.",
                icon: CircleCheck,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="group relative p-6 rounded-2xl border border-emerald-100 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-100/50 transition-all">
                  <div className="text-4xl font-bold text-emerald-200 group-hover:text-emerald-300 transition-colors mb-3">{item.step}</div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-emerald-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-emerald-600/70 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why SeedGlow */}
      <section className="py-20 bg-emerald-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900">Why SeedGlow?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Shield, title: "100% Transparent", desc: "Every dollar is tracked from contribution to vendor payment. See exactly what was purchased." },
              { icon: HeartHandshake, title: "Dignity-First Approach", desc: "No cash handouts. Funding goes to specific assets that unlock livelihoods and create independence." },
              { icon: Eye, title: "Real Impact Updates", desc: "Photos, receipts, and stories from the field. See the actual difference your contribution makes." },
              { icon: Users, title: "Local Agents", desc: "Verified community champions vet recipients, coordinate delivery, and report impact on the ground." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4 p-5 rounded-xl bg-white border border-emerald-100">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-emerald-900 text-sm">{item.title}</h3>
                    <p className="text-sm text-emerald-600/70 mt-1">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-emerald-800 to-emerald-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Make a Real Difference?
          </h2>
          <p className="text-emerald-200/80 mb-8 max-w-xl mx-auto">
            Every contribution funds a specific asset that transforms someone's livelihood. No overhead, no middlemen — just direct impact.
          </p>
          <Link
            to="/discover"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-emerald-800 font-semibold text-sm hover:bg-emerald-50 transition-all shadow-lg"
          >
            <HeartHandshake className="w-4 h-4" />
            Start Exploring
            <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="mt-8 flex items-center justify-center gap-6 text-emerald-300/60 text-xs">
            <span className="flex items-center gap-1">
              <CircleCheck className="w-3.5 h-3.5" /> Verified recipients
            </span>
            <span className="flex items-center gap-1">
              <CircleCheck className="w-3.5 h-3.5" /> Direct vendor payments
            </span>
            <span className="flex items-center gap-1">
              <CircleCheck className="w-3.5 h-3.5" /> Impact tracking
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-300/60 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs">
          SeedGlow — Social Asset Empowerment Platform. Built with dignity at the core.
        </div>
      </footer>
    </div>
  );
}