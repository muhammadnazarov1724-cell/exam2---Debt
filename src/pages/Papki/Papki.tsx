import { useTranslation } from 'react-i18next'
import Icon from '../Dashboard/components/Icon'
import FolderCard from './components/FolderCard'
import './papki.css'

export default function Papki() {
  const { t } = useTranslation()

  return (
    <main className="dashboard-content folders-page">
      <div className="folders-title-row">
        <h1>{t('folders')}</h1>
        <button className="add-folder-button" type="button"><Icon name="plus" />{t('addFolder')}</button>
      </div>
      <section className="folder-grid" aria-label={t('folders')}>
        <FolderCard />
      </section>
      <button className="quick-add folder-quick-add" type="button" aria-label={t('addFolder')}><Icon name="plus" /></button>
    </main>
  )
}
