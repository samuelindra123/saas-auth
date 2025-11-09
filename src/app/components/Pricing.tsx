const plans = [
  {
    name: "Free",
    price: "$0",
    desc: "For hobby projects and early startups.",
    features: ["1,000 MAUs", "Social & Passwordless Login", "Community Support"],
  },
  {
    name: "Pro",
    price: "$25",
    desc: "For growing businesses and production apps.",
    highlight: true,
    features: ["10,000 MAUs", "MFA", "Customizable UI", "Email Support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For large-scale applications.",
    features: ["Unlimited MAUs", "SAML & SSO", "99.99% SLA", "Dedicated Support"],
  },
]

export default function Pricing() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-6 text-center">
        <h4 className="text-slate-400 text-sm font-bold tracking-wider uppercase mb-2">Pricing</h4>
        <h3 className="text-white text-3xl md:text-4xl font-bold mb-12">Pricing that scales with you</h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-xl p-8 border ${
                p.highlight ? "border-primary shadow-[0_0_20px_rgba(79,70,229,0.4)]" : "border-white/10"
              } bg-white/5 flex flex-col gap-4`}
            >
              {p.highlight && (
                <span className="absolute -mt-5 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                  Most Popular
                </span>
              )}
              <h4 className="text-primary font-bold">{p.name}</h4>
              <p className="text-4xl font-bold text-white">{p.price}</p>
              <p className="text-slate-400 text-sm mb-4">{p.desc}</p>
              <ul className="text-sm text-left flex flex-col gap-2 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-400 text-lg">check_circle</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full h-11 rounded-lg font-bold ${
                  p.highlight
                    ? "bg-primary hover:bg-primary/90 text-white"
                    : "bg-white/5 hover:bg-white/10 text-white"
                }`}
              >
                {p.name === "Enterprise" ? "Contact Sales" : "Get Started"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
