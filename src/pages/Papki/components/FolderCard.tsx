import { useTranslation } from 'react-i18next'
import Icon from '../../Dashboard/components/Icon'

export default function FolderCard() {
  const { t } = useTranslation()

  return (
    <article className="folder-card">
      <div className="folder-card-heading">
        <span className="folder-card-icon"><Icon name="folders" /></span>
        <h2>{t('noFolder')}</h2>
        <button className="folder-more" type="button" aria-label={t('more')}><Icon name="more" /></button>
      </div>
      <dl className="folder-summary">
        <div><dt>{t('netBalance')}</dt><dd className="folder-net">0 <span>TJS</span></dd></div>
        <div><dt>{t('owedToYou')}</dt><dd className="text-green">+0 <span>TJS</span></dd></div>
        <div><dt>{t('youOwe')}</dt><dd className="text-red">-0 <span>TJS</span></dd></div>
      </dl>
      <button className="folder-open" type="button" aria-label={t('openFolder')}><Icon name="arrowRight" /></button>
    </article>
  )
}
