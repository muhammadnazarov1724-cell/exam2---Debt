import React, { useEffect, useRef, useState, type FormEvent  } from 'react'
import { useTranslation } from 'react-i18next'
import { useAddContact, useContactById, useEditContact } from '../../../hooks/useContacts'


    type Props = {
  id: string
  onClose: () => void
}

export default function ContactDialog({ id, onClose }: Props) {
  const { t } = useTranslation()

  const dialogRef = useRef<HTMLDialogElement>(null)

  const [error, setError] = useState('')

  const addMutation = useAddContact()
  const editMutation = useEditContact()
  const contactQuery = useContactById(id)

  const contact = contactQuery.data

  const isEditing = Boolean(id)

  const isPending =
    addMutation.isPending || editMutation.isPending

    useEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()

    return () => {
      dialog?.close()
    }
  }, [])

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = new FormData(e.currentTarget)

    const info = {
      name: String(form.get('name') ?? '').trim(),
      phone: String(form.get('phone') ?? '').trim(),
      note: String(form.get('note') ?? '').trim(),
    }

    if (!info.name) {
      setError('contactNameRequired')
      return
    }

    setError('')

    try {
      if (isEditing) {
        await editMutation.mutateAsync({
          id,
          info,
        })
      } else {
        await addMutation.mutateAsync(info)
      }

      onClose()
    } catch {
      setError('contactSaveError')
    }
  }

  return (
      <dialog
      ref={dialogRef}
      className="contact-dialog"
      aria-labelledby="contact-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        if (!isPending) onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !isPending) {
          onClose()
        }
      }}
    >
      <h2 id="contact-dialog-title">
        {isEditing ? t('contactEditTitle') : t('addContact')}
      </h2>

      {isEditing && contactQuery.isPending ? (
        <p className="contact-status">
          {t('contactsLoading')}
        </p>
      ) : contactQuery.isError ? (
        <div className="contact-status">
          <p role="alert">{t('contactLoadError')}</p>

          <button onClick={onClose}>
            {t('cancel')}
          </button>
        </div>
      ) : (
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder={t('fullName')}
            aria-label={t('fullName')}
            defaultValue={contact?.name ?? ''}
            maxLength={120}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder={t('contactPhoneHint')}
            aria-label={t('phone')}
            defaultValue={contact?.phone ?? ''}
            maxLength={40}
          />

          <textarea
            name="note"
            placeholder={t('contactNoteHint')}
            aria-label={t('notes')}
            defaultValue={contact?.note ?? ''}
            maxLength={1000}
            rows={3}
          />

          {error && (
            <p role="alert">{t(error)}</p>
          )}

          <div className="contact-buttons">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
            >
              {t('cancel')}
            </button>

            <button
              type="submit"
              className="add-contact-button"
              disabled={isPending}
            >
              {isPending
                ? t('saving')
                : isEditing
                  ? t('saveChanges')
                  : t('contactCreate')}
            </button>
          </div>
        </form>
      )}
    </dialog>
  )
}
