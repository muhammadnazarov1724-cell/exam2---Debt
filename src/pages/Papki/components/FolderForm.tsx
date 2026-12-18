import { type FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  useAddFolder,
  useEditFolder,
  useFolderById,
} from '../../../hooks/useFolders'

type Props = {
  id: string
  onClose: () => void
}

export default function FolderForm({ id, onClose }: Props) {
  const { t } = useTranslation()

  const addMutation = useAddFolder()
  const editMutation = useEditFolder()
  const folderQuery = useFolderById(id)

  const [error, setError] = useState('')

  const isEditing = Boolean(id)

  const isPending =
    addMutation.isPending || editMutation.isPending

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = new FormData(e.currentTarget)

    const info = {
      name: String(form.get('name') ?? '').trim(),
      color: String(form.get('color') ?? '#3979fa'),
    }

    if (!info.name) {
      setError('folderRequired')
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
      setError('folderSaveError')
    }
  }

  if (isEditing && folderQuery.isPending) {
    return <p>{t('foldersLoading')}</p>
  }

  if (isEditing && folderQuery.isError) {
    return (
      <div className="folder-status">
        <p role="alert">{t('foldersLoadError')}</p>

        <button onClick={() => folderQuery.refetch()}>
          {t('foldersRetry')}
        </button>

        <button onClick={onClose}>
          {t('cancel')}
        </button>
      </div>
    )
  }

  return (
    <form className="folder-form" onSubmit={handleSubmit}>
      <label>
        {t('folderName')}

        <input
          type="text"
          name="name"
          defaultValue={folderQuery.data?.name ?? ''}
          placeholder={t('folderName')}
          maxLength={120}
          required
        />
      </label>

      <label>
        {t('folderColor')}

        <input
          type="color"
          name="color"
          defaultValue={folderQuery.data?.color ?? '#3979fa'}
        />
      </label>

      <button
        type="submit"
        className="add-folder-button"
        disabled={isPending}
      >
        {isPending
          ? t('saving')
          : isEditing
            ? t('saveChanges')
            : t('addFolder')}
      </button>

      <button
        type="button"
        onClick={onClose}
        disabled={isPending}
      >
        {t('cancel')}
      </button>

      {error && <p role="alert">{t(error)}</p>}
    </form>
  )
}