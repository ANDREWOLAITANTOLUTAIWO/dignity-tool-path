import { X, Check, ArrowRight, Users, Shield, Camera } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AgentOnboardingModal() {
  const { isAgentModalOpen, setAgentModalOpen, onboardingStep, setOnboardingStep } = useApp();

  if (!isAgentModalOpen) return null;

  const steps = [
    {
      title: "Register as an Agent",
      description: "Agents are verified local champions who identify, vet, and support recipients in their community. You'll help upload photos, verify needs, and coordinate deliveries.",
      icon: Users,
    },
    {
      title: "Verify Your Identity",
      description: "Complete a quick verification process. We'll need a government ID and a community reference. This ensures every recipient is properly supported.",
      icon: Shield,
    },
    {
      title: "Submit Recipient Applications",
      description: "Identify community members who would benefit from an asset. Take photos, record their story, and submit their application with a vendor quote.",
      icon: Camera,
    },
    {
      title: "Track & Report Impact",
      description: "Once assets are funded, coordinate delivery, take delivery photos, and submit impact updates. Sponsors love seeing the real difference their contribution makes!",
      icon: Check,
    },
  ];

  const handleClose = () => {
    setAgentModalOpen(false);
    setOnboardingStep(0);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={handleClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-emerald-100">
          <h2 className="font-semibold text-emerald-900">Become a SeedGlow Agent</h2>
          <button onClick={handleClose} className="p-1 rounded-lg hover:bg-emerald-50 text-emerald-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {/* Steps */}
          <div className="space-y-0">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === onboardingStep;
              const isDone = i < onboardingStep;

              return (
                <div key={i} className="flex gap-4 pb-6 last:pb-0">
                  {/* Step indicator */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isDone
                          ? "bg-emerald-500 text-white"
                          : isActive
                          ? "bg-emerald-100 text-emerald-700 border-2 border-emerald-500"
                          : "bg-emerald-50 text-emerald-400"
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`w-0.5 h-full mt-1 ${isDone ? "bg-emerald-300" : "bg-emerald-100"}`} />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`w-4 h-4 ${isActive ? "text-emerald-600" : "text-emerald-400"}`} />
                      <h3 className={`font-semibold text-sm ${isActive ? "text-emerald-800" : "text-emerald-600"}`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs text-emerald-600/70 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-1.5">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === onboardingStep ? "bg-emerald-500 w-4" : "bg-emerald-200"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              {onboardingStep > 0 && (
                <button
                  onClick={() => setOnboardingStep(onboardingStep - 1)}
                  className="px-4 py-2 rounded-lg border border-emerald-200 text-emerald-700 text-sm font-medium hover:bg-emerald-50"
                >
                  Back
                </button>
              )}
              {onboardingStep < steps.length - 1 ? (
                <button
                  onClick={() => setOnboardingStep(onboardingStep + 1)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700"
                >
                  Next
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleClose}
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700"
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}