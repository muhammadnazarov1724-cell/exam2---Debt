import { useTranslation } from 'react-i18next'
import Icon from '../../Dashboard/components/Icon'

const contacts = [
  { name: 'acqafc' },
  { name: 'QA-Codex-Original-1' },
  { name: 'sasnjar' },
  { name: 'tolib' },
  { name: 'Tolibjon' },
  { name: 'Umar' },
  { name: 'Мухаммад' },
  { name: 'собир' },
  { name: 'ываываы' },
]

export default function ContactTable() {
  const { t } = useTranslation()

  return (
    <section className="contacts-table-card">
      <label className="contacts-search">
        <Icon name="search" />
        <input type="search" aria-label={t('searchContacts')} placeholder={t('searchContacts')} />
      </label>
      <div className="contacts-table-scroll">
        <table className="contacts-table">
          <thead>
            <tr>
              <th>{t('fullName')}</th>
              <th>{t('phone')}</th>
              <th>{t('netBalance')}</th>
              <th>{t('notes')}</th>
              <th>{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.name}>
                <td>{contact.name}</td>
                <td className="contact-muted">—</td>
                <td><span className="contact-balance">0 <small>TJS</small></span></td>
                <td className="contact-muted">—</td>
                <td><button className="contact-row-action" type="button" aria-label={`${t('actions')}: ${contact.name}`}><Icon name="more" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
