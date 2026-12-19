import { useEffect, useRef, useState, type FormEvent } from "react";

import { useTranslation } from "react-i18next";
import { useAddDebt, useEditDebt } from "../../../hooks/useDebts";
import {
  useContacts,
  useAddContact,
  useEditContact,
} from "../../../hooks/useContacts";

import { useFolders, useAddFolder } from "../../../hooks/useFolders";

import type { DebtDirection, DebtType } from "../../../api/debts";
import Icon from "../../Dashboard/components/Icon";

type Props = {
  initial: DebtDirection;
  onClose: () => void;
  debt?: DebtType & {
    paidAmount: number;
  };
};

export default function DebtDialog({ initial, onClose, debt }: Props) {
  const { t } = useTranslation();

  const dialogRef = useRef<HTMLDialogElement>(null);

  const [direction, setDirection] = useState(initial);
  const [contactId, setContactId] = useState(debt?.contact_id ?? "");
  const [chosenFolder, setChosenFolder] = useState<string>();
  const [error, setError] = useState("");

  const contactsQuery = useContacts();
  const foldersQuery = useFolders();

  const contacts = contactsQuery.data ?? [];
  const folders = foldersQuery.data ?? [];

  const addMutation = useAddDebt();
  const editMutation = useEditDebt();
  const contactMutation = useAddContact();
  const editContact = useEditContact();
  const folderMutation = useAddFolder();

  const selectedContact = contacts.find((contact) => contact.id === contactId);

  const folderId = chosenFolder || selectedContact?.folder_id || "";
  const movingContact =
    selectedContact && folderId && folderId !== selectedContact.folder_id;

  const isPending =
    editMutation.isPending ||
    editContact.isPending ||
    addMutation.isPending ||
    contactMutation.isPending ||
    folderMutation.isPending;

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const amount = Number(form.get("amount"));
    const description = String(form.get("description") ?? "").trim();
    const due_date = String(form.get("due_date") ?? "");
    const name = String(form.get("name") ?? "").trim();

    setError("");

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("debtUi.amountHint");
      return;
    }

    try {
      let id = contactId;

      if (contactId === "new") {
        if (!name) {
          setError("contactNameRequired");
          return;
        }

        const newContact = await contactMutation.mutateAsync({
          name,
          folder_id: folderId || undefined,
        });

        id = newContact.id;
        setContactId(id);
      }

      if (!id) {
        setError("debtUi.choose");
        return;
      }

      if (movingContact) {
        await editContact.mutateAsync({ id, info: { folder_id: folderId } });
      }

      const info = {
        contact_id: id,
        direction,
        amount,
        currency: debt?.currency ?? "TJS",
        description: debt ? description : description || undefined,
        due_date: due_date || undefined,
      };

      if (debt) {
        const changes = {
          ...info,
          status: amount === debt.paidAmount ? ("paid" as const) : debt.status,
        };

        await editMutation.mutateAsync({
          id: debt.id,
          info: changes,
        });
      } else {
        await addMutation.mutateAsync(info);
      }

      onClose();
    } catch {
      setError("debtUi.saveError");
    }
  }

  async function handleAddFolder() {
    const name = window.prompt(t("folderName"));

    if (!name?.trim()) return;

    try {
      const folder = await folderMutation.mutateAsync({
        name: name.trim(),
      });

      setChosenFolder(folder.id);
      setError("");
    } catch {
      setError("folderSaveError");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="debt-dialog"
      data-edit={debt ? true : undefined}
      aria-labelledby="debt-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!isPending) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !isPending) {
          onClose();
        }
      }}
    >
      <h2 id="debt-title">
        <Icon name={direction === "they_owe_me" ? "incoming" : "outgoing"} />

        {debt ? t("debtUi.editTitle") : t("addDebt")}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>
          {t("debtUi.person")} *
          <select
            value={contactId}
            onChange={(e) => {
              if (contactId) setChosenFolder(undefined);
              setContactId(e.target.value);
            }}
            required
            disabled={isPending || contactsQuery.isPending}
          >
            <option value="" disabled>
              {t("debtUi.choose")}
            </option>

            <option value="new">+ {t("debtUi.newPerson")}</option>

            {contacts.map((contact) => (
              <option key={contact.id} value={contact.id}>
                {contact.name}
              </option>
            ))}
          </select>
        </label>

        {contactId === "new" && (
          <input
            name="name"
            placeholder={t("debtUi.nameHint")}
            maxLength={120}
            required
          />
        )}

        <label className="half">
          {t("amount")} *
          <input
            type="number"
            name="amount"
            defaultValue={debt?.amount}
            placeholder={t("debtUi.amountHint")}
            min={Math.max(0.01, debt?.paidAmount ?? 0)}
            max="1000000000"
            step="0.01"
            readOnly={debt?.status === "paid"}
            required
          />
          {debt?.status === "paid" && <small>{t("debtUi.paidLock")}</small>}
        </label>

        <div className="debt-field half">
          {t("debtUi.type")} *
          <div className="debt-switch">
            <button
              type="button"
              aria-pressed={direction === "i_owe_them"}
              onClick={() => setDirection("i_owe_them")}
            >
              {t("youOwe")}
            </button>

            <button
              type="button"
              aria-pressed={direction === "they_owe_me"}
              onClick={() => setDirection("they_owe_me")}
            >
              {t("owedToYou")}
            </button>
          </div>
        </div>

        <div className="debt-field">
          <label htmlFor="debt-folder">{t("contactFolder")}</label>

          <div className="debt-inline">
            <select
              id="debt-folder"
              value={folderId}
              onChange={(e) => setChosenFolder(e.target.value)}
              disabled={isPending || foldersQuery.isPending}
            >
              <option value="" disabled={Boolean(selectedContact?.folder_id)}>
                {t("noFolder")}
              </option>

              {folders.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleAddFolder}
              disabled={isPending}
              aria-label={t("addFolder")}
            >
              <Icon name="plus" />
            </button>
          </div>
          {movingContact && (
            <small role="status">{t("debtUi.moveContact")}</small>
          )}
        </div>

        <label>
          {t("repaymentDate")}

          <input
            type="date"
            name="due_date"
            defaultValue={debt?.due_date?.slice(0, 10)}
            required={Boolean(debt?.due_date)}
          />
        </label>

        <label>
          {t("debtUi.description")}

          <textarea
            name="description"
            defaultValue={debt?.description ?? ""}
            rows={2}
            maxLength={1000}
          />
        </label>

        <div className="debt-field">
          {t("debtUi.photo")}

          <button className="debt-photo" type="button" disabled>
            {t("debtUi.noPhoto")}
          </button>
        </div>

        {(contactsQuery.isError || foldersQuery.isError) && (
          <p role="alert">{t("debtUi.loadError")}</p>
        )}

        {error && <p role="alert">{t(error)}</p>}

        <footer>
          <button type="button" onClick={onClose} disabled={isPending}>
            {t("cancel")}
          </button>

          <button type="submit" disabled={isPending || contactsQuery.isPending}>
            {isPending ? t("saving") : t("saveChanges")}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
