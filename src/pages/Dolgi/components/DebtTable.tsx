import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDebts } from "../../../hooks/useDebts";
import { useContacts } from "../../../hooks/useContacts";
import { useFolders } from "../../../hooks/useFolders";
import Icon from "../../Dashboard/components/Icon";
import DebtActions from "./DebtActions";
import DebtDialog from "./DebtDialog";
import { Link } from "react-router-dom";

export default function DebtTable() {
  const { t, i18n } = useTranslation();

  const [search, setSearch] = useState("");
  const [contactId, setContactId] = useState("");
  const [folderId, setFolderId] = useState("");

  const debtsQuery = useDebts();
  const contactsQuery = useContacts();
  const foldersQuery = useFolders();

  const debts = debtsQuery.data ?? [];
  const contacts = contactsQuery.data ?? [];
  const folders = foldersQuery.data ?? [];

  const [editing, setEditing] = useState<(typeof debts)[number] | null>(null);

  if (debtsQuery.isPending || contactsQuery.isPending) {
    return <p>{t("debtUi.loading")}</p>;
  }

  if (debtsQuery.isError || contactsQuery.isError) {
    return <p role="alert">{t("debtUi.loadError")}</p>;
  }

  const filteredDebts = debts.filter((debt) => {
    const contact = contacts.find((item) => item.id === debt.contact_id);

    const matchesSearch =
      !search.trim() ||
      contact?.name.toLowerCase().includes(search.trim().toLowerCase());

    const matchesContact = !contactId || debt.contact_id === contactId;

    const matchesFolder = !folderId || contact?.folder_id === folderId;

    return matchesSearch && matchesContact && matchesFolder;
  });

  return (
    <>
      <div className="debt-filters">
        <label className="debt-search">
          <Icon name="search" />

          <input
            type="search"
            placeholder={t("searchByName")}
            aria-label={t("searchByName")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <div className="debt-filter-row">
          <select
            className="debt-select"
            aria-label={t("allContacts")}
            value={contactId}
            onChange={(e) => setContactId(e.target.value)}
          >
            <option value="">{t("allContacts")}</option>

            {contacts.map((contact) => (
              <option key={contact.id} value={contact.id}>
                {contact.name}
              </option>
            ))}
          </select>

          <select
            className="debt-select"
            aria-label={t("allFolders")}
            value={folderId}
            onChange={(e) => setFolderId(e.target.value)}
          >
            <option value="">{t("allFolders")}</option>

            {folders.map((folder) => (
              <option key={folder.id} value={folder.id}>
                {folder.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="debt-table-wrap">
        <div className="debt-table-head">
          <span>{t("fullName")}</span>
          <span>{t("amount")}</span>
          <span>{t("debtUi.remaining")}</span>
          <span>{t("repaymentDate")}</span>
        </div>

        {filteredDebts.map((debt) => {
          const contact = contacts.find((item) => item.id === debt.contact_id);

          const incoming = debt.direction === "they_owe_me";

          const percent =
            Number(debt.amount) > 0
              ? Math.round((debt.remaining / Number(debt.amount)) * 100)
              : 0;

          return (
            <article className="debt-table-row" key={debt.id}>
              <div className="debt-name-cell">
                <span
                  className={`debt-type-icon ${
                    incoming ? "debt-type-in" : "debt-type-out"
                  }`}
                >
                  <Icon name={incoming ? "incoming" : "outgoing"} />
                </span>

                <strong>
  <Link
    className="debt-detail-link"
    to={`/dolgi/${debt.id}`}
  >
    {contact?.name || "—"}
  </Link>
</strong>
              </div>

              <div
                className={`debt-amount ${
                  incoming ? "text-green" : "text-red"
                }`}
              >
                {debt.remaining > 0 && (incoming ? "+" : "-")}
                {debt.remaining.toLocaleString(i18n.language)}

                <span> {debt.currency}</span>
              </div>

              <div className="debt-progress-cell">
                <div className="debt-progress-label">
                  {debt.paidAmount > 0 && (
                    <span>
                      {debt.paidAmount} {t("paid")}
                    </span>
                  )}

                  <strong className={incoming ? "text-green" : "text-red"}>
                    {percent}%
                  </strong>
                </div>

                <div
                  className={`debt-progress-track ${
                    incoming ? "progress-in" : "progress-out"
                  }`}
                >
                  <span style={{ width: `${percent}%` }} />
                </div>
              </div>

              <div className="debt-date">
                <span>▦</span>

                {new Date(debt.created_at).toLocaleDateString(i18n.language)}

                <span>—</span>

                {debt.due_date?.slice(0, 10) || "—"}
              </div>
              <DebtActions
                name={contact?.name ?? "—"}
                onEdit={() => setEditing(debt)}
              />
            </article>
          );
        })}

        {filteredDebts.length === 0 && (
          <p className="debt-message">
            {debts.length ? t("debtUi.noResults") : t("debtUi.empty")}
          </p>
        )}
      </div>
      {editing && (
        <DebtDialog
          key={editing.id}
          debt={editing}
          initial={editing.direction}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
