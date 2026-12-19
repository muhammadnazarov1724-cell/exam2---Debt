import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Icon from "./Icon";
import FullscreenButton from "./FullscreenButton";
import "./language-picker.css";
import { useUserStore } from "../../../store/useUserStore";
import { useLogout } from "../../../hooks/useLogout";
import { Link } from "react-router-dom";
import "./account-menu.css";
import { useThemeStore } from "../../../store/useThemeStore";

const languages = [
  { code: "en", label: "🇬🇧 English", shortCode: "EN" },
  { code: "ru", label: "🇷🇺 Русский", shortCode: "RU" },
  { code: "tg", label: "🇹🇯 Тоҷикӣ", shortCode: "TJ" },
] as const;

export default function DashboardHeader() {
  const { t, i18n } = useTranslation();
  const logout = useLogout();
  const [activeTab, setActiveTab] = useState<"profile" | "settings">("profile");
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const profileRef = useRef<HTMLDetailsElement>(null);
  const user = useUserStore((state) => state.user);
  const firstLetter = user?.name?.trim().charAt(0).toUpperCase() || "?";
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const languagePickerRef = useRef<HTMLDivElement>(null);
  const currentLanguage = i18n.resolvedLanguage || i18n.language;

  useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    function applyTheme() {
      const isDark =
        theme === "dark" || (theme === "auto" && systemTheme.matches);

      document.documentElement.classList.toggle("dark-mode", isDark);
    }

    applyTheme();

    systemTheme.addEventListener("change", applyTheme);

    return () => {
      systemTheme.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        event.target instanceof Node &&
        !languagePickerRef.current?.contains(event.target)
      ) {
        setIsLanguageMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsLanguageMenuOpen(false);

        if (profileRef.current) {
          profileRef.current.open = false;
        }
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function selectLanguage(language: (typeof languages)[number]["code"]) {
    void i18n.changeLanguage(language);
    setIsLanguageMenuOpen(false);
  }

  return (
    <>
      <header className="dashboard-topbar">
        <button
          className="topbar-menu"
          type="button"
          aria-label={t("openMenu")}
        >
          <Icon name="menu" />
        </button>
        <div className="topbar-actions">
          <div className="language-picker" ref={languagePickerRef}>
            <button
              type="button"
              className={`topbar-icon language-trigger${isLanguageMenuOpen ? " language-trigger-open" : ""}`}
              aria-label={t("language")}
              aria-haspopup="menu"
              aria-expanded={isLanguageMenuOpen}
              onClick={() => setIsLanguageMenuOpen((open) => !open)}
            >
              <Icon name="language" />
            </button>
            {isLanguageMenuOpen && (
              <div
                className="language-menu"
                role="menu"
                aria-label={t("language")}
              >
                {languages.map((language) => (
                  <button
                    className={`language-option${currentLanguage === language.code ? " language-option-active" : ""}`}
                    key={language.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={currentLanguage === language.code}
                    onClick={() => selectLanguage(language.code)}
                  >
                    <span>{language.label}</span>
                    <span className="language-short-code">
                      ({language.shortCode})
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            className="topbar-icon notification-icon"
            aria-label={t("notifications")}
          >
            <Icon name="notifications" />
            <span>2</span>
          </button>
          <FullscreenButton />
          <details className="account-menu" ref={profileRef}>
            <summary className="topbar-avatar" aria-label={t("profileMenu")}>
              {firstLetter}
            </summary>

            <div className="account-panel">
              <div className="account-info">
                <div className="topbar-avatar">{firstLetter}</div>

                <div>
                  <strong>{user?.name || "..."}</strong>
                  <small>{t("owner")}</small>
                </div>

                <button
                  type="button"
                  aria-label={t("logout")}
                  onClick={() => logout.mutate()}
                  disabled={logout.isPending}
                />
              </div>

              <div className="account-tabs">
                <button
                  type="button"
                  aria-pressed={activeTab === "profile"}
                  onClick={() => setActiveTab("profile")}
                >
                  {t("profile")}
                </button>

                <button
                  type="button"
                  aria-pressed={activeTab === "settings"}
                  onClick={() => setActiveTab("settings")}
                >
                  {t("settings")}
                </button>
              </div>

{activeTab === 'profile' ? (
  <>
    {['editProfile', 'viewProfile', 'socialProfile'].map((item) => (
      <Link
        key={item}
        to="/profile"
        className={item}
        onClick={() => {
          if (profileRef.current) {
            profileRef.current.open = false
          }
        }}
      >
        {t(item)}
      </Link>
    ))}

    <button
      type="button"
      onClick={() => logout.mutate()}
      disabled={logout.isPending}
    >
      {logout.isPending ? t('loggingOut') : t('logout')}
    </button>
  </>
) : (
  <div className="account-settings">
    <fieldset>
      <legend>{t('themeMode')}</legend>

      <div className="account-modes">
        {(['light', 'dark', 'auto'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={theme === mode}
            onClick={() => setTheme(mode)}
          >
            <i className={mode} aria-hidden="true" />
            {t(mode)}
          </button>
        ))}
      </div>
    </fieldset>

    <span>{t('support')}</span>

    <span>{t('privacyCenter')}</span>
  </div>
)}
            </div>
          </details>
        </div>
      </header>
    </>
  );
}
