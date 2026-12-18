import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import Icon, { type IconName } from "./Icon";
import { useState } from "react";
import { useLogout } from "../../../hooks/useLogout";
import { useUserStore } from "../../../store/useUserStore";

const links: { key: string; icon: IconName; to: string }[] = [
  { key: "dashboard", icon: "dashboard", to: "/" },
  { key: "debts", icon: "debts", to: "/dolgi" },
  { key: "contacts", icon: "contacts", to: "/contacts" },
  { key: "folders", icon: "folders", to: "/papki" },
];

export default function Sidebar() {
  const { t } = useTranslation();
  const user = useUserStore((state) => state.user)

  const [menuOpen, setMenuOpen] = useState(false);
  const logout = useLogout();

  return (
    <aside className="dashboard-sidebar">
      <NavLink className="sidebar-brand" to="/" aria-label="Debtly">
        <span className="brand-icon">D</span>
        <span>debtly</span>
      </NavLink>
      <p className="sidebar-caption">ADL 5:8</p>
      <nav className="sidebar-navigation" aria-label={t("mainNavigation")}>
        {links.map((link) => (
          <NavLink
            className={({ isActive }) =>
              `sidebar-link${isActive && link.to !== "#" ? " sidebar-link-active" : ""}`
            }
            to={link.to}
            key={link.key}
          >
            <Icon className="sidebar-link-icon" name={link.icon} />
            <span>{t(link.key)}</span>
            {link.key === "debts" && <span className="sidebar-badge">8</span>}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-user-area">
        {menuOpen && (
          <div className="sidebar-user-menu">
            <NavLink to="/profile" onClick={() => setMenuOpen(false)}>
              {t("profile")}
            </NavLink>
            <button
              type="button"
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
            >
              {logout.isPending ? t("loggingOut") : t("logout")}
            </button>
          </div>
        )}
        <button
          className="sidebar-user"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
        >
          <div className="user-avatar">
          {user?.name?.trim().charAt(0).toUpperCase() || '?'}
          </div>
          <div className="sidebar-user-copy">
            <strong>{user?.name || '...'}</strong>
            <span>{t("owner")}</span>
          </div>
          <Icon className="user-chevron" name="chevron" />
        </button>
      </div>
    </aside>
  );
}
