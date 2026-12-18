import { useTranslation } from 'react-i18next'
import Icon from '../../Dashboard/components/Icon'

export default function DebtFilters() {
  const { t } = useTranslation()
  return (
    <div className="debt-filters">
      <label className="debt-search">
        <Icon name="contacts" />
        <input aria-label={t('searchByName')} placeholder={t('searchByName')} />
      </label>
      <div className="debt-filter-row">
        <button className="debt-select" type="button">{t('allContacts')}<span>⌄</span></button>
        <button className="debt-select" type="button">{t('allFolders')}<span>⌄</span></button>
        <button className="debt-icon-button" type="button" aria-label={t('filter')}><span className="filter-glyph">☷</span></button>
        <button className="debt-icon-button" type="button" aria-label={t('sort')}><span className="sort-glyph">↕</span></button>
      </div>
    </div>
  )
}
