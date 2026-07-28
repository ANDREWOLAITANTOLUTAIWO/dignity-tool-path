import { useState } from "react";
import { X, Check, Lock, HeartHandshake } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { mockVendorBreakdowns } from "@/data/mockData";

export default function GiftCheckoutModal() {
  const { selectedAssetRequest, setSelectedAssetRequest, isCheckoutOpen, setCheckoutOpen, contribute, getRecipient } = useApp();
  const [amount, setAmount] = useState<number>(0);
  const [message, setMessage] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [step, setStep] = useState<"amount" | "confirm" | "done">("amount");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen || !selectedAssetRequest) return null;
  const ar = selectedAssetRequest;
  const recipient = getRecipient(ar.recipientId);
  const breakdown = mockVendorBreakdowns[ar.id] || [];
  const remaining = ar.targetAmount - ar.fundedAmount;

  const suggestedAmounts = [25, 50, 100, remaining];

  const handleSubmit = () => {
    if (amount <= 0) return;
    setIsSubmitting(true);
    setTimeout(() => {
      contribute(ar.id, amount, message || undefined, anonymous);
      setIsSubmitting(false);
      setStep("done");
    }, 800);
  };

  const handleClose = () => {
    setCheckoutOpen(false);
    setSelectedAssetRequest(null);
    setStep("amount");
    setAmount(0);
    setMessage("");
    setAnonymous(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={handleClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-emerald-100">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-emerald-600" />
            <h2 className="font-semibold text-emerald-900">Contribute to Asset</h2>
          </div>
          <button onClick={handleClose} className="p-1 rounded-lg hover:bg-emerald-50 text-emerald-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === "done" ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-emerald-900 mb-2">Thank You!</h3>
            <p className="text-emerald-700/70 mb-6">
              Your contribution of <strong>${amount}</strong> to {recipient?.name}'s {ar.assetName} has been recorded.
            </p>
            <p className="text-sm text-emerald-600/60 mb-6">
              You'll receive updates as the asset is purchased and delivered. Every contribution is fully transparent.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Recipient info */}
            <div className="p-5 bg-emerald-50/50 border-b border-emerald-100">
              <div className="flex items-center gap-3">
                <img src={recipient?.photo} alt={recipient?.name} className="w-10 h-10 rounded-full bg-emerald-100" />
                <div>
                  <p className="font-medium text-emerald-900 text-sm">{recipient?.name}</p>
                  <p className="text-xs text-emerald-600/70">{ar.assetName}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-xs text-emerald-600/70">Remaining</p>
                  <p className="font-bold text-emerald-800">${remaining.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {step === "amount" && (
              <div className="p-5 space-y-4">
                {/* Vendor Breakdown */}
                <div>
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
                      <span className="font-bold text-emerald-900">${ar.targetAmount}</span>
                    </div>
                  </div>
                </div>

                {/* Amount */}
                <div>
                  <label className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2 block">Contribution Amount</label>
                  <div className="flex gap-2 mb-3">
                    {suggestedAmounts.map((a) => (
                      <button
                        key={a}
                        onClick={() => setAmount(a)}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                          amount === a
                            ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                            : "border-emerald-200 text-emerald-600 hover:border-emerald-300"
                        }`}
                      >
                        ${a === remaining ? `${a}` : a}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500 font-medium">$</span>
                    <input
                      type="number"
                      min={1}
                      max={remaining}
                      value={amount || ""}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      placeholder="Custom amount"
                      className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-emerald-200 text-sm text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2 block">Message (optional)</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Leave an encouraging message..."
                    rows={2}
                    className="w-full px-3 py-2 rounded-lg border border-emerald-200 text-sm text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 resize-none"
                  />
                </div>

                {/* Anonymous toggle */}
                <label className="flex items-center gap-2 text-sm text-emerald-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  Contribute anonymously
                </label>

                <button
                  onClick={() => setStep("confirm")}
                  disabled={amount <= 0}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Continue — ${amount || 0}
                </button>
              </div>
            )}

            {step === "confirm" && (
              <div className="p-5 space-y-4">
                <div className="bg-emerald-50 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-700">Amount</span>
                    <span className="font-semibold text-emerald-900">${amount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-700">Recipient</span>
                    <span className="text-emerald-900">{recipient?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-700">Asset</span>
                    <span className="text-emerald-900">{ar.assetName}</span>
                  </div>
                  {message && (
                    <div className="flex justify-between text-sm">
                      <span className="text-emerald-700">Message</span>
                      <span className="text-emerald-900 italic">"{message}"</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-700">Anonymous</span>
                    <span className="text-emerald-900">{anonymous ? "Yes" : "No"}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-emerald-600/60">
                  <Lock className="w-3 h-3" />
                  Secure payment via Stripe. Funds go directly to the vendor.
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("amount")}
                    className="flex-1 py-2.5 rounded-xl border border-emerald-200 text-emerald-700 font-semibold text-sm hover:bg-emerald-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 disabled:opacity-60 transition-all"
                  >
                    {isSubmitting ? "Processing..." : "Confirm Payment"}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}