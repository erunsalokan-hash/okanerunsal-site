import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import GradientRing from "./GradientRing";
import { scrollToTarget } from "../lib/smooth";
import { site } from "../data/site";
import { posts } from "../data/blog";

const LINKS = [
  { label: "Home", target: "#top" },
  { label: "Films", target: "#work" },
  { label: "AI", target: "#ai" },
  { label: "Consult", target: "#consult" },
  { label: "About", target: "#about" },
  ...(posts.length ? [{ label: "Blog", target: "/blog" }] : []),
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname === "/consultation") return setActive("#consult");
    if (location.pathname.startsWith("/blog")) return setActive("/blog");
    if (!onHome) return setActive("#work");
    const ids = ["#top", "#work", "#ai", "#consult", "#about", "#contact"];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const t = setTimeout(() => ids.forEach((id) => document.querySelector(id) && obs.observe(document.querySelector(id)!)), 300);
    return () => {
      clearTimeout(t);
      obs.disconnect();
    };
  }, [onHome, location.key]);

  const go = (target: string) => {
    if (target === "/blog") return navigate("/blog");
    if (target === "#consult" && !onHome) return navigate("/consultation");
    if (onHome) scrollToTarget(target === "#top" ? 0 : target);
    else navigate("/", { state: { scrollTo: target === "#top" ? 0 : target } });
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <div
        className={`inline-flex items-center rounded-full border border-white/10 bg-surface px-2 py-2 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        <button onClick={() => go("#top")} aria-label="Home" className="group relative h-9 w-9 rounded-full transition-transform duration-300 hover:scale-110">
          <span className="absolute inset-0 rounded-full accent-gradient transition-transform duration-500 group-hover:rotate-180" />
          <span className="absolute inset-[2px] overflow-hidden rounded-full bg-bg">
            <img src={site.avatar} alt={site.name} className="h-full w-full object-cover" />
          </span>
        </button>

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        {LINKS.map((l) => (
          <button
            key={l.label}
            onClick={() => go(l.target)}
            className={`${l.label === "Home" ? "hidden sm:block " : ""}whitespace-nowrap rounded-full px-2 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
              active === l.target ? "bg-stroke/50 text-text-primary" : "text-muted hover:bg-stroke/50 hover:text-text-primary"
            }`}
          >
            {l.label}
          </button>
        ))}

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        <button onClick={() => go("#contact")} className="group relative rounded-full text-xs sm:text-sm">
          <GradientRing />
          <span className="relative flex items-center gap-1 whitespace-nowrap rounded-full bg-surface px-3 py-1.5 backdrop-blur-md sm:px-4 sm:py-2">
            Say hi <span aria-hidden>↗</span>
          </span>
        </button>
      </div>
    </nav>
  );
}
