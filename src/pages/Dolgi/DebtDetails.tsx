import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import {
  useAddPayment,
  useDebtById,
  useEditDebt,
  usePayments,
} from "../../hooks/useDebts";
import { useContactById } from "../../hooks/useContacts";
import DebtDetailsView from "./components/DebtDetailsView";
import DebtDialog from "./components/DebtDialog";
import DebtAdd from "./components/DebtAdd";

export default function DebtDetails() {
  const { id = "" } = useParams();

  const { t } = useTranslation();

  const [editing, setEditing] = useState(false);
  const edit = useEditDebt();
  const query = useDebtById(id);

  const debt = query.data;

  const contact = useContactById(debt?.contact_id ?? "");

  const history = usePayments(id);

  const add = useAddPayment();

  if (query.isError || contact.isError || history.isError) {
    return (
      <main className="dashboard-content">
        <p role="alert">{t("debtUi.loadError")}</p>

        <Link to="/dolgi">{t("debtDetails.back")}</Link>
      </main>
    );
  }

  if (!debt || !contact.data || !history.data) {
    return <p className="dashboard-content">{t("debtUi.loading")}</p>;
  }

  const total = Math.round(Number(debt.amount) * 100);

  const paid = history.data.reduce((sum, payment) => {
    return sum + Math.round(Number(payment.amount) * 100);
  }, 0);

  const closed = debt.status === "paid";

  const left = closed ? 0 : Math.max(0, total - paid);

  const busy = edit.isPending || add.isPending;

  return (
    <>
      <DebtDetailsView
        debt={debt}
        name={contact.data.name}
        payments={history.data}
        remaining={left / 100}
        busy={busy}
        error={edit.isError || add.isError}
        canReopen={paid < total}
        onEdit={() => setEditing(true)}
        onReopen={() => {
          add.reset();
          edit.mutate({ id, info: { status: paid > 0 ? "partial" : "pending" } });
        }}
        onPayment={(e) => {
          e.preventDefault();

          const form = e.currentTarget;

          const amount = Number(new FormData(form).get("amount"));

          if (busy || !(amount > 0) || Math.round(amount * 100) > left) {
            return;
          }

          edit.reset();
          add.mutate(
            {
              id,
              info: { amount },
            },
            {
              onSuccess: () => {
                form.reset();

                if (form.matches(":popover-open")) {
                  form.hidePopover();
                }
              },
            },
          );
        }}
      />

      {editing && (
        <DebtDialog
          initial={debt.direction}
          debt={{ ...debt, paidAmount: (total - left) / 100 }}
          onClose={() => setEditing(false)}
        />
      )}
      <DebtAdd />
    </>
  );
}
