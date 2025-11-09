export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 text-white mb-2">
              <svg className="size-6 text-primary" viewBox="0 0 48 48" fill="none">
                <path
                  d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z"
                  fill="currentColor"
                />
              </svg>
              <h2 className="font-bold">AuthFlow</h2>
            </div>
            <p className="text-slate-400">Secure authentication for everyone.</p>
          </div>

          <div>
            <h5 className="text-white font-bold mb-3">Product</h5>
            <a className="block text-slate-400 hover:text-white">Features</a>
            <a className="block text-slate-400 hover:text-white">Pricing</a>
            <a className="block text-slate-400 hover:text-white">Integrations</a>
            <a className="block text-slate-400 hover:text-white">Changelog</a>
          </div>

          <div>
            <h5 className="text-white font-bold mb-3">Developers</h5>
            <a className="block text-slate-400 hover:text-white">Docs</a>
            <a className="block text-slate-400 hover:text-white">API</a>
            <a className="block text-slate-400 hover:text-white">SDKs</a>
            <a className="block text-slate-400 hover:text-white">Status</a>
          </div>

          <div>
            <h5 className="text-white font-bold mb-3">Company</h5>
            <a className="block text-slate-400 hover:text-white">About</a>
            <a className="block text-slate-400 hover:text-white">Careers</a>
            <a className="block text-slate-400 hover:text-white">Contact</a>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-slate-500 text-sm">
          © 2025 AuthFlow, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
