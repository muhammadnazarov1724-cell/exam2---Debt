import { useTranslation } from 'react-i18next'
import Icon from '../../Dashboard/components/Icon'
import type { Folder } from '../../../api/folders'
import { useDeleteFolder } from '../../../hooks/useFolders'

type Props = {
  folder: Folder
  onEdit: (id: string) => void
}

export default function FolderCard({ folder, onEdit }: Props) {
  const { t } = useTranslation()

  const deleteMutation = useDeleteFolder()

  function handleDelete() {
    const confirmed = window.confirm(
      t('folderConfirm', { name: folder.name })
    )

    if (confirmed) {
      deleteMutation.mutate(folder.id)
    }
  }

  return (
    <article className="folder-card">
      <div className="folder-card-heading">
        <span
          className="folder-card-icon"
          style={{ color: folder.color || '#3979fa' }}
        >
          <Icon name="folders" />
        </span>

        <h2>{folder.name}</h2>
      </div>

      <div className="folder-actions">
        <button
          type="button"
          onClick={() => onEdit(folder.id)}
          disabled={deleteMutation.isPending}
        >
          {t('editFolder')}
        </button>

        <button
          type="button"
          className="folder-delete"
          onClick={handleDelete}
          disabled={deleteMutation.isPending}
        >
          {t('deleteFolder')}
        </button>
      </div>

      {deleteMutation.isError && (
        <p role="alert">{t('folderDeleteError')}</p>
      )}
    </article>
  )
}