import { useTranslation } from 'react-i18next'
import Icon from '../Dashboard/components/Icon'
import ContactTable from './components/ContactTable'
import './contact.css'

export default function Contact() {
  const { t } = useTranslation()

  return (
    <main className="dashboard-content contacts-page">
      <div className="contacts-title-row">
        <h1>{t('contacts')}</h1>
        <button className="add-contact-button" type="button"><Icon name="plus" />{t('addContact')}</button>
      </div>
      <ContactTable />
      <button className="quick-add contact-quick-add" type="button" aria-label={t('addContact')}><Icon name="plus" /></button>
    </main>
  )
}
