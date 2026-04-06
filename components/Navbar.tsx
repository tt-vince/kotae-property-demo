export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Brand */}
        <div className="text-xl font-extrabold tracking-tighter text-primary font-headline">
          EstateConcierge
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center space-x-8">
          <a
            href="#"
            className="text-primary border-b-2 border-primary pb-1 font-headline text-sm font-semibold tracking-tight"
          >
            Browse
          </a>
          <a
            href="#"
            className="text-on-surface-variant hover:text-primary transition-colors font-headline text-sm font-semibold tracking-tight"
          >
            Rent
          </a>
          <a
            href="#"
            className="text-on-surface-variant hover:text-primary transition-colors font-headline text-sm font-semibold tracking-tight"
          >
            List
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Mobile: search + menu icons */}
          <button className="md:hidden p-2 bg-surface-container-highest/50 rounded-full">
            <span className="material-symbols-outlined text-primary">
              search
            </span>
          </button>
          <button className="md:hidden p-2 bg-surface-container-highest/50 rounded-full">
            <span className="material-symbols-outlined text-primary">menu</span>
          </button>

          {/* Desktop: login + sign up */}
          <button className="hidden md:block px-5 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-highest/50 rounded-full transition-all">
            Login
          </button>
          <button className="hidden md:block px-6 py-2.5 bg-gradient-to-br from-primary to-primary-container text-white text-sm font-semibold rounded-full shadow-md hover:scale-95 duration-200 transition-all">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}
