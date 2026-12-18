import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './Icon'
import './language-picker.css'

const languages = [
  { code: 'en', label: 'English', shortCode: 'EN' },
  { code: 'ru', label: 'Русский', shortCode: 'RU' },
  { code: 'tg', label: 'Тоҷикӣ', shortCode: 'TJ' },
] as const

export default function DashboardHeader() {
  const { t, i18n } = useTranslation()
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false)
  const languagePickerRef = useRef<HTMLDivElement>(null)
  const currentLanguage = i18n.resolvedLanguage || i18n.language

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (event.target instanceof Node && !languagePickerRef.current?.contains(event.target)) {
        setIsLanguageMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsLanguageMenuOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function selectLanguage(language: (typeof languages)[number]['code']) {
    void i18n.changeLanguage(language)
    setIsLanguageMenuOpen(false)
  }

  return (
    <>
      <header className="dashboard-topbar">
        <button className="topbar-menu" type="button" aria-label={t('openMenu')}><Icon name="menu" /></button>
        <div className="topbar-actions">
          <div className="language-picker" ref={languagePickerRef}>
            <button
              type="button"
              className={`topbar-icon language-trigger${isLanguageMenuOpen ? ' language-trigger-open' : ''}`}
              aria-label={t('language')}
              aria-haspopup="menu"
              aria-expanded={isLanguageMenuOpen}
              onClick={() => setIsLanguageMenuOpen((open) => !open)}
            >
              <Icon name="language" />
            </button>
            {isLanguageMenuOpen && (
              <div className="language-menu" role="menu" aria-label={t('language')}>
                {languages.map((language) => (
                  <button
                    className={`language-option${currentLanguage === language.code ? ' language-option-active' : ''}`}
                    key={language.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={currentLanguage === language.code}
                    onClick={() => selectLanguage(language.code)}
                  >
                    <span>{language.label}</span>
                    <span className="language-short-code">({language.shortCode})</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="button" className="topbar-icon notification-icon" aria-label={t('notifications')}><Icon name="notifications" /><span>2</span></button>
          <div className="topbar-avatar">A</div>
        </div>
      </header>
    </>
  )
}
