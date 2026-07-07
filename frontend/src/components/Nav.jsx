import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";

const linkBase =
  "text-sm tracking-wide uppercase font-medium transition-colors";
const linkIdle = "text-charcoal/80 hover:text-maroon";
const linkActive = "text-maroon";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const bookNow = () => {
    if (location.pathname === "/hall") {
      const el = document.getElementById("booking");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/hall#booking");
    }
  };

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-cream-warm shadow-[0_6px_20px_-14px_rgba(80,29,33,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 lg:px-8 h-16 lg:h-20">
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full bg-maroon text-cream flex items-center justify-center font-display text-xl leading-none">B</span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-xl text-maroon-deep">Babji</span>
            <span className="text-[0.65rem] tracking-[0.25em] uppercase text-charcoal-soft">Caterers & Hall</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          <NavLink data-testid="nav-home" end to="/" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>Home</NavLink>
          <NavLink data-testid="nav-catering" to="/catering" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>Catering</NavLink>
          <NavLink data-testid="nav-hall" to="/hall" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>The Hall</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <a
            data-testid="nav-phone"
            href={`tel:${SITE.phoneTel}`}
            className="hidden md:inline text-sm text-charcoal-soft hover:text-maroon transition-colors"
          >
            {SITE.phoneDisplay}
          </a>
          <button
            data-testid="nav-book-now"
            onClick={bookNow}
            className="btn-gold pulse-gold !py-2.5 !px-5 text-sm"
          >
            Book Now
          </button>
          <button
            data-testid="nav-menu-toggle"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden w-10 h-10 rounded-full border border-cream-warm flex items-center justify-center text-maroon"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div data-testid="mobile-menu" className="lg:hidden bg-cream border-t border-cream-warm">
          <div className="px-5 py-6 flex flex-col gap-4">
            <NavLink data-testid="m-nav-home" end to="/" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>Home</NavLink>
            <NavLink data-testid="m-nav-catering" to="/catering" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>Catering</NavLink>
            <NavLink data-testid="m-nav-hall" to="/hall" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>The Hall</NavLink>
            <a href={`tel:${SITE.phoneTel}`} className="text-sm text-charcoal-soft">{SITE.phoneDisplay}</a>
          </div>
        </div>
      )}
    </header>
  );
}
