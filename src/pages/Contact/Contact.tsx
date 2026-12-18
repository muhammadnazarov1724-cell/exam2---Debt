import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../Dashboard/components/Icon'
import ContactTable from './components/ContactTable'
import ContactDialog from './components/ContactDialog'
import './contact.css'

export default function Contact() {
  const { t } = useTranslation()

  const [isOpen, setIsOpen] = useState(false)
  const [editId, setEditId] = useState('')

  function openAdd() {
    setEditId('')
    setIsOpen(true)
  }

  function openEdit(id: string) {
    setEditId(id)
    setIsOpen(true)
  }

  function closeDialog() {
    setIsOpen(false)
    setEditId('')
  }

  return (
    <main className="dashboard-content contacts-page">
      <div className="contacts-title-row">
        <h1>{t('contacts')}</h1>

        <button
          className="add-contact-button"
          type="button"
          onClick={openAdd}
        >
          <Icon name="plus" />
          {t('addContact')}
        </button>
      </div>

      <ContactTable onEdit={openEdit} />

      {isOpen && (
        <ContactDialog
          id={editId}
          onClose={closeDialog}
        />
      )}

      <button
        className="quick-add contact-quick-add"
        type="button"
        onClick={openAdd}
        aria-label={t('addContact')}
      >
        <Icon name="plus" />
      </button>
    </main>
  )
}