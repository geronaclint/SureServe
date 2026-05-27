import { useState } from "react";
import { Check, Crown, Star, Zap, BarChart3 } from "lucide-react";

const plans = [
  {
    name: "Standard",
    subtitle: "Basic seller portal access",
    price: "0",
    icon: Star,
    accent: "slate",
    features: [
      "Process unlimited service requests",
      "Basic ticket management",
      "Standard dashboard views",
    ],
  },
  {
    name: "Advanced",
    subtitle: "Unlock premium store analytics",
    price: "499",
    icon: BarChart3,
    accent: "orange",
    popular: true,
    features: [
      "Everything in Standard",
      "Detailed Revenue Analytics",
      "Customer retention insights",
      "Priority request visibility",
      "Unlimited historical exports",
    ],
  }
];

function PlanCard({ plan, currentPlan, onUpgrade }) {
  const Icon = plan.icon;
  const isOrange = plan.accent === "orange";
  const isCurrent = currentPlan === plan.name;

  let buttonLabel = "";
  if (isCurrent) {
    buttonLabel = "Current Plan";
  } else if (plan.name === "Standard") {
    buttonLabel = `Downgrade to ${plan.name}`;
  } else {
    buttonLabel = `Upgrade to ${plan.name}`;
  }

  return (
    <div
      className={`relative flex min-h-[480px] flex-col rounded-2xl bg-white p-6 shadow-sm ${
        isCurrent
          ? "border-2 border-emerald-500 ring-2 ring-emerald-200"
          : isOrange
          ? "border-2 border-orange-500"
          : "border border-slate-200"
      }`}
    >
      {plan.popular && !isCurrent && (
        <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-orange-500 px-5 py-1 text-sm font-bold text-white shadow-md">
          <Star className="h-3 w-3 fill-white" />
          Recommended
        </div>
      )}

      {isCurrent && (
        <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full bg-emerald-500 px-5 py-1 text-sm font-bold text-white shadow-md">
          ✓ Active Plan
        </div>
      )}

      <div className="mb-5 flex items-center gap-3">
        <Icon
          className={`h-6 w-6 ${
            isOrange ? "text-orange-500" : "text-slate-500"
          }`}
        />
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">{plan.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{plan.subtitle}</p>
        </div>
      </div>

      <div className="mb-7 mt-2">
        <span className="text-4xl font-extrabold text-slate-900">₱{plan.price}</span>
        <span className="ml-1 text-slate-500 font-medium">/month</span>
      </div>

      <ul className="space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-slate-700">
            <Check
              className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                isOrange ? "text-orange-500" : "text-slate-400"
              }`}
            />
            <span className="text-sm font-medium">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <button
          type="button"
          disabled={isCurrent}
          onClick={() => onUpgrade(plan.name)}
          className={`w-full rounded-xl py-4 font-bold transition ${
            isCurrent
              ? "bg-emerald-50 text-emerald-600 cursor-default"
              : isOrange
              ? "bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/30"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

export default function SellerSubscription() {
  const [currentPlan, setCurrentPlan] = useState(() => {
    return localStorage.getItem("sellerSubscription") || "Standard";
  });

  const handleUpgrade = (planName) => {
    if (planName === currentPlan) return;
    const action = planName === "Standard" ? "Downgrade" : "Upgrade";

    if (window.confirm(`${action} to ${planName} plan? Your analytics access will update immediately.`)) {
      localStorage.setItem("sellerSubscription", planName);
      setCurrentPlan(planName);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-10 py-6">
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-100 text-orange-500 shadow-inner">
          <Crown className="h-10 w-10" />
        </div>
        <h1 className="mt-8 text-4xl font-black text-slate-900 tracking-tight">Advanced Subscription</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
          Unlock the full potential of your SureServe business with our Advanced Analytics subscription. Get deeper insights into your customers and revenue.
        </p>

        <div className="mt-8 inline-flex items-center gap-4 rounded-full bg-white p-1 shadow-sm border border-slate-200">
          <button className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-sm">Monthly Billing</button>
          <button className="rounded-full px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-900 transition">Annual (Save 20%)</button>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
        {plans.map((plan) => (
          <PlanCard
            key={plan.name}
            plan={plan}
            currentPlan={currentPlan}
            onUpgrade={handleUpgrade}
          />
        ))}
      </div>
    </div>
  );
}
