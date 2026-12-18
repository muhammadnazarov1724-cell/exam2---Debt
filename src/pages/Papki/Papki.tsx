import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useFolders } from '../../hooks/useFolders'
import { useUserStore } from '../../store/useUserStore'
import Icon from '../Dashboard/components/Icon'
import FolderCard from './components/FolderCard'
import FolderForm from './components/FolderForm'
import './papki.css'

export default function Papki() {
  const { t } = useTranslation()

  const user = useUserStore((state) => state.user)

  const {
    data: folders,
    isLoading,
    isError,
    refetch,
  } = useFolders()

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

  function closeForm() {
    setIsOpen(false)
    setEditId('')
  }

  return (
    <main className="dashboard-content folders-page">
      <div className="folders-title-row">
        <h1>{t('folders')}</h1>

        <button
          className="add-folder-button"
          type="button"
          onClick={openAdd}
          disabled={!user || isOpen}
        >
          <Icon name="plus" />
          {t('addFolder')}
        </button>
      </div>

      {isOpen && (
        <FolderForm
          key={editId || 'new'}
          id={editId}
          onClose={closeForm}
        />
      )}

      {(!user || isLoading) && (
        <p className="folder-status">
          {t('foldersLoading')}
        </p>
      )}

      {isError && (
        <div className="folder-status">
          <p role="alert">{t('foldersLoadError')}</p>

          <button onClick={() => refetch()}>
            {t('foldersRetry')}
          </button>
        </div>
      )}

      {folders?.length === 0 && !isOpen && (
        <p className="folder-status">
          {t('foldersEmpty')}
        </p>
      )}

      <section className="folder-grid">
        {folders?.map((folder) => (
          <FolderCard
            key={folder.id}
            folder={folder}
            onEdit={openEdit}
          />
        ))}
      </section>

      <button
        className="quick-add folder-quick-add"
        type="button"
        aria-label={t('addFolder')}
        onClick={openAdd}
        disabled={!user || isOpen}
      >
        <Icon name="plus" />
      </button>
    </main>
  )
}
