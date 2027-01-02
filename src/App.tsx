import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Index from "./pages/Index";
import FilmPage from "./pages/FilmPage";
import ConsultPage from "./pages/ConsultPage";
import BlogPage from "./pages/BlogPage";
const AiPortfolioPage = lazy(() => import("./pages/AiPortfolioPage"));
import PostPage from "./pages/PostPage";
import LinksPage from "./pages/LinksPage";
import { posts } from "./data/blog";
import { usePageMeta } from "./lib/meta";
import { startSmoothScroll, scrollToTarget } from "./lib/smooth";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none", transform: "none" } }}
      exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  usePageMeta(location.pathname);
  const isPortfolio = location.pathname.replace(/\/$/, "") === "/ai-portfolio";
  const isLinks = location.pathname.replace(/\/$/, "") === "/links";
  const [isLoading, setIsLoading] = useState(location.pathname === "/");

  useEffect(() => {
    startSmoothScroll();
  }, []);

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />}</AnimatePresence>
      {!isPortfolio && !isLinks && <Navbar />}
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          const hash = (history.state?.usr as any)?.scrollTo as string | undefined;
          scrollToTarget(hash ?? 0, true);
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }}
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Index ready={!isLoading} /></Page>} />
          <Route path="/ai-portfolio" element={<Page><Suspense fallback={<div className="min-h-screen bg-bg" />}><AiPortfolioPage /></Suspense></Page>} />
          <Route path="/links" element={<Page><LinksPage /></Page>} />
          <Route path="/consultation" element={<Page><ConsultPage /></Page>} />
          {posts.length > 0 && <Route path="/blog" element={<Page><BlogPage /></Page>} />}
          <Route path="/blog/:slug" element={<Page><PostPage /></Page>} />
          <Route path="/work/:slug" element={<Page><FilmPage /></Page>} />
          <Route path="*" element={<Page><Index ready={!isLoading} /></Page>} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
