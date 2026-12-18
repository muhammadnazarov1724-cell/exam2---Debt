import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";
import { getMyProfile, updateMyProfile } from "../../api/user";
import { useUserStore } from "../../store/useUserStore";
import { useLogout } from "../../hooks/useLogout";
import Icon from "../Dashboard/components/Icon";
import "./profile.css";
import { useThemeStore } from "../../store/useThemeStore";

const languages = [
  { code: "en", label: "🇬🇧 English" },
  { code: "ru", label: "🇷🇺 Русский" },
  { code: "tg", label: "🇹🇯 Тоҷикӣ" },
] as const;

export default function Profile() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const setUser = useUserStore((state) => state.setUser);
  const logout = useLogout();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const isDarkMode =
    theme === "dark" ||
    (theme === "auto" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  const profileQuery = useQuery({
    queryKey: ["profile"],
    queryFn: getMyProfile,
  });

  const updateMutation = useMutation({
    mutationFn: () => updateMyProfile(name.trim()),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["profile"], updatedUser);
      setUser(updatedUser);
      setName(updatedUser.name);
      setIsEditing(false);
    },
  });

  const profile = profileQuery.data;
  const currentLanguage = i18n.resolvedLanguage || i18n.language;

  function startEditing() {
    setName(profile?.name ?? "");
    setIsEditing(true);
  }

  function toggleDarkMode() {
    setTheme(isDarkMode ? "light" : "dark");
  }

  function changeLanguage(language: (typeof languages)[number]["code"]) {
    void i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  }

  if (profileQuery.isLoading) {
    return <main className="profile-page">{t("loadingProfile")}</main>;
  }

  if (profileQuery.isError || !profile) {
    return (
      <main className="profile-page">
        <p className="profile-feedback profile-feedback-error">
          {t("profileLoadError")}
        </p>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <h1 className="profile-page-title">{t("profileTitle")}</h1>

      <section className="profile-card profile-identity-card">
        <div className="profile-avatar">
          {profile.name.trim().charAt(0).toUpperCase()}
        </div>

        <div className="profile-identity-copy">
          {isEditing ? (
            <div className="profile-name-form">
              <input
                className="profile-name-input"
                value={name}
                onChange={(event) => setName(event.currentTarget.value)}
                aria-label={t("profileName")}
                maxLength={120}
              />

              <div className="profile-form-actions">
                <button
                  className="profile-small-button profile-save-button"
                  type="button"
                  disabled={!name.trim() || updateMutation.isPending}
                  onClick={() => updateMutation.mutate()}
                >
                  {updateMutation.isPending ? t("saving") : t("saveChanges")}
                </button>

                <button
                  className="profile-small-button"
                  type="button"
                  onClick={() => setIsEditing(false)}
                >
                  {t("cancel")}
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-name-line">
              <h2>{profile.name}</h2>
              <button
                className="profile-edit-button"
                type="button"
                aria-label={t("editProfileName")}
                onClick={startEditing}
              >
                ✎
              </button>
            </div>
          )}

          <span className="profile-role-badge">{t("owner")}</span>
          <p className="profile-email">{profile.email}</p>
        </div>
      </section>

      {updateMutation.isError && (
        <p className="profile-feedback profile-feedback-error">
          {t("profileSaveError")}
        </p>
      )}

      {updateMutation.isSuccess && (
        <p className="profile-feedback">{t("profileUpdated")}</p>
      )}

      <Link
        className="profile-card profile-contact-link profile-section"
        to="/contacts"
      >
        <span className="profile-contact-icon">
          <Icon name="contacts" />
        </span>
        <span className="profile-contact-copy">
          <strong>{t("contactShortcut")}</strong>
          <span>{t("contactShortcutDescription")}</span>
        </span>
        <Icon className="profile-contact-arrow" name="arrowRight" />
      </Link>

      <section className="profile-card profile-section">
        <h2 className="profile-section-title">{t("settings")}</h2>

        <div className="profile-setting-row">
          <span className="profile-setting-copy">
            <strong>{t("darkMode")}</strong>
            <span>{t("darkModeDescription")}</span>
          </span>

          <button
            className="profile-theme-toggle"
            type="button"
            role="switch"
            aria-checked={isDarkMode}
            aria-label={t("darkMode")}
            onClick={toggleDarkMode}
          />
        </div>

        <div className="profile-setting-row">
          <span className="profile-setting-copy">
            <strong>{t("language")}</strong>
          </span>
        </div>

        <div className="profile-language-list">
          {languages.map((language) => (
            <button
              className="profile-language-button"
              key={language.code}
              type="button"
              aria-pressed={currentLanguage === language.code}
              onClick={() => changeLanguage(language.code)}
            >
              {language.label}
            </button>
          ))}
        </div>
      </section>

      <button
        className="profile-logout-button"
        type="button"
        disabled={logout.isPending}
        onClick={() => logout.mutate()}
      >
        {logout.isPending ? t("loggingOut") : t("logout")}
      </button>
    </main>
  );
}
