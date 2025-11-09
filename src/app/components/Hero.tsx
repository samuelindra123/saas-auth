export default function Hero() {
  return (
    <section className="group py-24 md:py-32 text-center relative z-10 cursor-pointer">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-200px] left-[-300px] w-[800px] h-[800px] bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] rounded-full blur-3xl opacity-40 group-hover:opacity-60 group-hover:scale-110 group-hover:blur-2xl transition-all duration-700 ease-out" />
        <div className="absolute bottom-[-200px] right-[-300px] w-[800px] h-[800px] bg-gradient-to-bl from-[#7C3AED] to-[#4F46E5] rounded-full blur-3xl opacity-40 group-hover:opacity-60 group-hover:scale-110 group-hover:blur-2xl transition-all duration-700 ease-out" />
        {/* Additional hover effect elements */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#EC4899]/0 via-[#7C3AED]/20 to-[#4F46E5]/0 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
      </div>

      <div className="container mx-auto px-6 flex flex-col items-center gap-8">
        <h1 className="text-white text-5xl md:text-6xl font-black tracking-tight max-w-3xl group-hover:scale-105 transition-transform duration-500">
          Modern Authentication for Modern Apps
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl group-hover:text-slate-300 transition-colors duration-500">
          The complete, developer-first platform to add authentication to your app in minutes.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="bg-primary hover:bg-primary/90 text-white px-6 h-12 rounded-lg font-bold group-hover:shadow-lg group-hover:shadow-primary/50 transition-shadow duration-500">
            Get Started Free
          </button>
          <button className="bg-white/5 hover:bg-white/10 text-white px-6 h-12 rounded-lg font-bold group-hover:bg-white/10 group-hover:shadow-lg group-hover:shadow-white/10 transition-all duration-500">
            Read the Docs
          </button>
        </div>
      </div>
    </section>
  )
}
