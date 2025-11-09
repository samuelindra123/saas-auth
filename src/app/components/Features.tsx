const features = [
  {
    icon: "key_off",
    title: "Passwordless Login",
    desc: "Secure magic link and OTP-based authentication.",
  },
  {
    icon: "group_add",
    title: "Social Sign-On",
    desc: "Integrate Google, GitHub, and more in minutes.",
  },
  {
    icon: "shield_lock",
    title: "Multi-Factor Auth",
    desc: "Add an extra layer of security with TOTP or biometrics.",
  },
  {
    icon: "manage_accounts",
    title: "User Management",
    desc: "Powerful dashboard to manage users.",
  },
  {
    icon: "vpn_lock",
    title: "SAML & SSO",
    desc: "Enterprise-ready single sign-on for your clients.",
  },
  {
    icon: "palette",
    title: "Customizable UI",
    desc: "Easily theme login to match your brand.",
  },
]

export default function Features() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-6 text-center">
        <h4 className="text-slate-400 text-sm font-bold tracking-wider uppercase mb-3">
          Features
        </h4>
        <h3 className="text-white text-3xl md:text-4xl font-extrabold mb-16">
          All the features you need, none of the complexity you don’t.
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group flex flex-col items-center text-center gap-4 rounded-2xl border border-white/10 
              bg-gradient-to-br from-white/5 to-transparent p-6 shadow-xl 
              hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30 hover:scale-[1.02] 
              transition-all duration-300 ease-out backdrop-blur-sm"
            >
              {/* ICON */}
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 
              group-hover:bg-primary/20 transition-colors duration-300">
                <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </span>
              </div>

              {/* TITLE */}
              <h2 className="text-white font-bold text-lg group-hover:text-primary transition-colors duration-300">
                {f.title}
              </h2>

              {/* DESC */}
              <p className="text-slate-400 text-sm leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
