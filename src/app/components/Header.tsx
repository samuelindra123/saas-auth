export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-[#0F172A]/70 border-b border-white/10">
      <div className="container mx-auto px-6 flex items-center justify-between h-20">
        <div className="flex items-center gap-3 text-white">
          <svg className="size-6 text-primary" viewBox="0 0 48 48" fill="none">
            <path
              d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z"
              fill="currentColor"
            />
          </svg>
          <h2 className="text-xl font-bold">AuthFlow</h2>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#" className="relative group transition-colors duration-300 hover:text-white">
            Features
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-[#7C3AED] group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>
          <a href="#" className="relative group transition-colors duration-300 hover:text-white">
            Pricing
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-[#7C3AED] group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>
          <a href="#" className="relative group transition-colors duration-300 hover:text-white">
            Docs
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-[#7C3AED] group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>
          <a href="#" className="relative group transition-colors duration-300 hover:text-white">
            Integrations
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-[#7C3AED] group-hover:w-full transition-all duration-300 ease-out"></span>
          </a>

          <div className="flex gap-2">
            <button className="relative bg-white/5 px-4 h-10 rounded-lg hover:bg-white/10 transition-all duration-300 overflow-hidden group">
              <span className="relative z-10">Sign In</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-[#7C3AED]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 ease-out"></div>
            </button>
            <button className="relative bg-primary px-4 h-10 rounded-lg hover:bg-primary/90 text-white transition-all duration-300 overflow-hidden group hover:shadow-lg hover:shadow-primary/50 hover:scale-105">
              <span className="relative z-10">Sign Up</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-[#7C3AED] rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
