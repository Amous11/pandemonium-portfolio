import { Suspense, lazy, useEffect } from "react";
import { AnimatePresence, LazyMotion, domAnimation } from "motion/react";
import { Route, Routes, useLocation } from "react-router-dom";
import { TransparentNavbar } from "./components/TransparentNavbar.jsx";
import { PageUp } from "./components/PageUp";
import { MediaCarousel } from "./components/MediaCarousel";
import { pages, pageTitle, siteUrl } from "./site.js";

const routes = Object.entries(pages).map(([path, page]) => ({
  path,
  Component: lazy(page.load),
}));

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const pathname = location.pathname.replace(/\/$/, "") || "/";
    const route = routes.find(({ path }) => path.toLowerCase() === pathname.toLowerCase());
    if (route) {
      const { path } = route;
      document.title = pageTitle(path);
      document.querySelector('meta[name="description"]')?.setAttribute("content", pages[path].description);
      document.querySelector('link[rel="canonical"]')?.setAttribute("href", `${siteUrl}${path}`);
    }
  }, [location.pathname]);

  return (
    <>
      <TransparentNavbar />
      <Suspense>
        <LazyMotion features={domAnimation}>
          <AnimatePresence mode="wait" initial={false}>
            <MediaCarousel>
              <Routes location={location} key={location.pathname}>
                {routes.map(({ path, Component }) => (
                  <Route key={path} path={path} element={<Component />} />
                ))}
              </Routes>
            </MediaCarousel>
          </AnimatePresence>
        </LazyMotion>
      </Suspense>
      <PageUp />
    </>
  );
}

export default App;
