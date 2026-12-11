import { useCallback, useEffect, useMemo, useState } from "react";
import { loadContent, saveContent, setPath, type Content } from "./content";
import { ContentCtx } from "./components/ui";
import Chrome from "./components/Chrome";
import Hero from "./components/Hero";
import Mission from "./components/Mission";
import Roadmap from "./components/Roadmap";
import Tiers from "./components/Tiers";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import LegalPage, { DOC_TITLES, parseHash, type Route } from "./components/Legal";
import Admin from "./components/Admin";
import { fetchContent } from "./supabase";

export default function App() {
  const [content, setContent] = useState<Content>(() => loadContent());
  const [route, setRoute] = useState<Route>(() => parseHash());
  const [adminOpen, setAdminOpen] = useState(() => window.location.hash === "#/admin");

  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); setAdminOpen(window.location.hash === "#/admin"); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    fetchContent().then((remote) => { setContent(remote); saveContent(remote); }).catch(() => undefined);
  }, []);

  useEffect(() => {
    document.title = DOC_TITLES[route];
    if (route !== "home") window.scrollTo(0, 0);
  }, [route]);

  const update = useCallback((path: string, value: string) => {
    setContent((prev) => {
      const next = setPath(prev, path, value);
      saveContent(next);
      return next;
    });
  }, []);


  const ctx = useMemo(() => ({ c: content, update, edit: false, setEdit: () => undefined }), [content, update]);

  return (
    <ContentCtx.Provider value={ctx}>
      <div className="min-h-screen bg-ink text-fog">
        {adminOpen && <Admin onClose={() => { setAdminOpen(false); window.location.hash = "#/"; }} onPublished={(next) => { setContent(next); saveContent(next); }} />}
        <Chrome route={route} />

        <main className="pt-14 lg:pl-[88px]">
          {route === "home" ? (
            <>
              <Hero />
              <Mission />
              <Roadmap />
              <Tiers />
              <Faq />
            </>
          ) : (
            <LegalPage kind={route} />
          )}
          <Footer />
        </main>

      </div>
    </ContentCtx.Provider>
  );
}
