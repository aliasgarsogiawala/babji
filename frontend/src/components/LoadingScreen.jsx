import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

/**
 * First-paint loading screen with Babji logo. Fades out once the initial page
 * has loaded (or after a short guard) so users always see the brand mark first.
 */
export default function LoadingScreen() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("babji-splash-seen")) {
      setHide(true);
      return;
    }
    const done = () => {
      setHide(true);
      sessionStorage.setItem("babji-splash-seen", "1");
    };
    const t = setTimeout(done, 1600);
    window.addEventListener("load", done, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", done);
    };
  }, []);

  return (
    <div className={`loading-screen ${hide ? "hide" : ""}`} data-testid="loading-screen" aria-hidden={hide}>
      <div className="loading-logo">
        <img src={SITE.brandLogo} alt="Babji Caterers" />
      </div>
      <div className="loading-word">Babji Caterers &amp; Hall</div>
      <div className="loading-bar" />
    </div>
  );
}
