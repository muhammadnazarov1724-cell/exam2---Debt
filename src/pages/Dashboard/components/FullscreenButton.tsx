import { useTranslation } from "react-i18next";
import "./fullscreen.css";
import { useEffect, useState } from "react";

export default function FullscreenButton() {
  const { t } = useTranslation();
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      setFailed(true);
      console.log(error);
    }
  }

  useEffect(() => {
    function handleFullscreenChange() {
      setActive(!!document.fullscreenElement);
      setFailed(false);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const label = t(active ? "exitFullscreen" : "fullscreen");

  return (
    <button
      type="button"
      className="topbar-icon fullscreen-button"
      aria-label={label}
      onClick={toggleFullscreen}
      onBlur={() => setFailed(false)}
      onMouseLeave={() => setFailed(false)}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="3" y="2" width="19" height="19" rx="4" opacity=".42" />
        <rect x="1" y="13" width="10" height="10" rx="2.5" />
        <path
          d={active ? "M18 6l-6 6m0-5v5h5" : "M12 12l6-6m-5 0h5v5"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="fullscreen-hint" role="status">
        {failed ? t("fullscreenError") : label}
      </span>
    </button>
  );
}
