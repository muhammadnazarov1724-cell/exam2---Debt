import { useTranslation } from "react-i18next";
import DebtChart from "./components/DebtChart";
import RecentPayments from "./components/RecentPayments";
import { useUserStore } from "../../store/useUserStore";
import DebtSummary from "../Dolgi/components/DebtSummary";
import DebtAdd from "../Dolgi/components/DebtAdd";

export default function Dashboard() {
  const { t } = useTranslation();
  const user = useUserStore((state) => state.user);

  return (
    <main className="dashboard-content">
      <div className="dashboard-welcome">
        <h1>{t("welcome", { name: user?.name ?? "" })}</h1>

        <DebtAdd />
      </div>
      <DebtSummary />{" "}
      <section className="dashboard-panels">
        <DebtChart />
        <RecentPayments />
      </section>
      <footer className="dashboard-footer">
        <span>© 2026 Debtly</span>
        <span>{t("footer")}</span>
      </footer>
    </main>
  );
}
