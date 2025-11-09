export default function CtaBanner() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* CTA card */}
        <div className="relative rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(79,70,229,0.4)]">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#EC4899]" />

          {/* Semi-dark overlay (buat teks lebih jelas) */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />

          {/* Decorative glows */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl opacity-40" />
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-white/10 rounded-full blur-2xl opacity-40" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center gap-8 p-12 md:p-16">
            <h3 className="text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
              Ready to Secure Your App?
            </h3>
            <p className="text-white/95 text-lg md:text-xl leading-relaxed max-w-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              Create an account and start integrating modern, secure authentication in minutes. 
              No credit card required — start for free today.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mt-4">
              {/* Primary button */}
              <button
                className="group bg-white text-primary font-extrabold px-8 py-4 rounded-xl transition-all duration-300 
                hover:bg-primary hover:text-white hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] active:scale-[0.97]"
              >
                <span className="flex items-center gap-2 justify-center">
                  Sign Up Now
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </span>
              </button>

              {/* Secondary button */}
              <button
                className="border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl 
                hover:bg-white/10 hover:border-white/80 transition-all duration-300 
                hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-[0.97]"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
