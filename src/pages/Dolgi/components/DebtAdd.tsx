import { useState } from "react";
import { useTranslation } from "react-i18next";
import DebtDialog from "./DebtDialog";
import Icon from "../../Dashboard/components/Icon";
import type { DebtDirection } from "../../../api/debts";
import "../debt-ui.css";

export default function DebtAdd() {
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);

  const [direction, setDirection] = useState<DebtDirection | null>(null);

  function handleChoose(type: DebtDirection) {
    setDirection(type);
    setOpen(false);
  }

  return (
    <>
      <div className="debt-tools">
        <button
          type="button"
          className="quick-add"
          aria-label={t("addDebt")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name="plus" />
        </button>

        {open && (
          <div className="debt-choices">
            <button type="button" onClick={() => handleChoose("i_owe_them")}>
              <span>{t("youOwe")}</span>
              <Icon name="outgoing" />
            </button>

            <button type="button" onClick={() => handleChoose("they_owe_me")}>
              <span>{t("owedToYou")}</span>
              <Icon name="incoming" />
            </button>
          </div>
        )}
      </div>

      {direction && (
        <DebtDialog initial={direction} onClose={() => setDirection(null)} />
      )}
    </>
  );
}
