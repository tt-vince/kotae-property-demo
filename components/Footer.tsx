export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 mt-16 md:mt-20 bg-slate-50 border-t border-slate-200/20">
      <div className="max-w-7xl mx-auto">
        {/* Desktop: 4-column grid | Mobile: stacked */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4 md:space-y-6">
            <div className="text-lg font-bold text-slate-900 font-headline">
              EstateConcierge
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Redefining the rental experience through curated discovery and
              premium concierge care.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-400 hover:text-primary transition-all"
                aria-label="Website"
              >
                <span className="material-symbols-outlined">public</span>
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-primary transition-all"
                aria-label="Email"
              >
                <span className="material-symbols-outlined">
                  alternate_email
                </span>
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-primary transition-all"
                aria-label="Share"
              >
                <span className="material-symbols-outlined">share</span>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-widest text-slate-900">
              Explore
            </h5>
            {/* Mobile: 2-column grid for links */}
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
              {["About", "FAQ", "Contact Us", "Careers"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-slate-500 hover:text-primary underline decoration-blue-500/30 underline-offset-4 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-widest text-slate-900">
              Legal
            </h5>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-primary underline decoration-blue-500/30 underline-offset-4 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h5 className="font-bold text-xs uppercase tracking-widest text-slate-900">
              Stay Updated
            </h5>
            <p className="text-sm text-slate-500">
              Get new listings and market insights in your inbox.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-surface border border-outline-variant/30 focus:ring-1 focus:ring-primary rounded-l-full px-4 py-2 w-full text-sm outline-none focus:border-primary transition-colors"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-r-full hover:bg-primary-container transition-all shrink-0">
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-slate-200/10 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <p className="text-sm text-slate-500">
            © 2025 EstateConcierge. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">Designed for modern living.</p>
        </div>
      </div>
    </footer>
  );
}
