import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from '../../Dashboard/components/Icon'
import {
  useContacts,
  useDeleteContact,
} from '../../../hooks/useContacts'

type Props = {
  onEdit: (id: string) => void
}

export default function ContactTable({ onEdit }: Props) {
  const { t } = useTranslation()

  const [search, setSearch] = useState('')

  const { data: contacts = [], isPending, isError } = useContacts()

  const deleteMutation = useDeleteContact()

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase()) ||
    contact.phone?.includes(search)
  )

  function handleDelete(id: string, name: string) {
    if (window.confirm(t('contactConfirm', { name }))) {
      deleteMutation.mutate(id)
    }
  }

  if (isPending) {
    return <p>{t('contactsLoading')}</p>
  }

  if (isError) {
    return <p>{t('contactLoadError')}</p>
  }

  return (
    <section className="contacts-table-card">
      <label className="contacts-search">
        <Icon name="search" />

        <input
          type="search"
          placeholder={t('searchContacts')}
          aria-label={t('searchContacts')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>

      {deleteMutation.isError && (
        <p role="alert">{t('contactDeleteError')}</p>
      )}

      {filteredContacts.length === 0 && (
        <p className="contact-status">
          {search ? t('contactsMissing') : t('contactsEmpty')}
        </p>
      )}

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
          {filteredContacts.map((contact) => (
            <tr key={contact.id}>
              <td>{contact.name}</td>

              <td data-label={t('phone')}>
                {contact.phone || '—'}
              </td>

              <td data-label={t('netBalance')}>—</td>

              <td data-label={t('notes')}>
                {contact.note || '—'}
              </td>

              <td>
                <details name="contact-actions">
                  <summary
                    className="contact-row-action"
                    aria-label={t('actions')}
                  >
                    <Icon name="more" />
                  </summary>

                  <div className="contact-menu">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.currentTarget
                          .closest('details')
                          ?.removeAttribute('open')

                        onEdit(contact.id)
                      }}
                    >
                      {t('editContact')}
                    </button>

                    <button
                      type="button"
                      className="contact-delete"
                      disabled={deleteMutation.isPending}
                      onClick={() =>
                        handleDelete(contact.id, contact.name)
                      }
                    >
                      {t('deleteContact')}
                    </button>
                  </div>
                </details>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}