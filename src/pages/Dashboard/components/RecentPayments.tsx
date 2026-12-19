import { useState } from "react";
import { useUserStore } from "../../../store/useUserStore";
import { useContacts } from "../../../hooks/useContacts";
import { useDebts } from "../../../hooks/useDebts";
import { useQueries } from "@tanstack/react-query";
import { getPayments } from "../../../api/debts";
import RecentPaymentsView from "./RecentPaymentsView";

export default function RecentPayments() {
  const [showAll, setShowAll] = useState(false);

  const userId = useUserStore((state) => state.user?.id);

  const contacts = useContacts();

  const query = useDebts();

  const debts = query.data ?? [];

  const history = useQueries({
    queries: debts.map((debt) => ({
      queryKey: ["payments", userId, debt.id],

      queryFn: () => getPayments(debt.id),

      enabled: !!userId && !debt.payments,
    })),
  });

  const requests = [
    contacts,
    query,
    ...history.filter((_, index) => !debts[index].payments),
  ];

  const names = new Map(
    contacts.data?.map((contact) => [contact.id, contact.name]),
  );

  const payments = debts
    .flatMap((debt, index) => {
      const rows = debt.payments ?? history[index].data ?? [];

      return rows.map((payment) => ({
        ...payment,

        name: names.get(debt.contact_id) ?? "",

        currency: debt.currency,

        incoming: debt.direction === "they_owe_me",
      }));
    })
    .sort((a, b) => Date.parse(b.paid_at) - Date.parse(a.paid_at));

  return (
    <RecentPaymentsView
      payments={payments}
      loading={requests.some((request) => request.isPending)}
      error={requests.some((request) => request.isError)}
      showAll={showAll}
      onToggle={() => setShowAll(!showAll)}
      onRetry={() => {
        requests.forEach((request) => {
          if (request.isError) {
            void request.refetch();
          }
        });
      }}
    />
  );
}
