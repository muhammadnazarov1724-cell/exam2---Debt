import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useRegister } from '../../hooks/useRegister'
import './register.css'

type RegisterFields = {
  username: string
  email: string
  password: string
}

export default function Register() {
  const { t } = useTranslation()
  const registerMutation = useRegister()
  const [form, setForm] = useState<RegisterFields>({
    username: '',
    email: '',
    password: '',
  })
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  function handleChange(field: keyof RegisterFields, event: ChangeEvent<HTMLInputElement>) {
    const value = event.currentTarget.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const info = {
      name: form.username,
      email: form.email,
      password: form.password,
    }

    registerMutation.mutate(info)
  }

  return (
    <main className="register-page">
      <section className="register-card" aria-labelledby="register-title">
        <div className="register-logo" aria-label="ADL 5:8">
          <svg viewBox="0 0 48 42" aria-hidden="true">
            <path d="M24 5v28M12 10h24M24 8 9 13m15-5 15 5M9 13l-6 11h12L9 13Zm30 0-6 11h12l-6-11ZM19 34h10M16 38h16" />
            <path d="M3 24c1 5 11 5 12 0m18 0c1 5 11 5 12 0" />
          </svg>
          <span>ADL 5:8</span>
        </div>

        <div className="register-heading-row">
          <h1 id="register-title">{t('registration')}</h1>
          <a href="/login" className="register-login-link">{t('alreadyHaveAccount')}</a>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-fields">
            <label className="register-field">
              <span>{t('username')}<b>*</b></span>
              <input
                type="text"
                name="username"
                placeholder={t('usernamePlaceholder')}
                autoComplete="username"
                value={form.username}
                onChange={(event) => handleChange('username', event)}
                required
              />
            </label>
            <label className="register-field">
              <span>{t('email')}<b>*</b></span>
              <input
                type="email"
                name="email"
                placeholder={t('emailPlaceholder')}
                autoComplete="email"
                value={form.email}
                onChange={(event) => handleChange('email', event)}
                required
              />
            </label>
            <label className="register-field">
              <span>{t('password')}<b>*</b></span>
              <div className="register-password-wrap">
                <input
                  type={isPasswordVisible ? 'text' : 'password'}
                  name="password"
                  placeholder="••••••"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(event) => handleChange('password', event)}
                  minLength={6}
                  required
                />
                <button
                  className="password-visibility"
                  type="button"
                  aria-label={isPasswordVisible ? t('hidePassword') : t('showPassword')}
                  aria-pressed={isPasswordVisible}
                  onClick={() => setIsPasswordVisible((visible) => !visible)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {isPasswordVisible ? (
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                    ) : (
                      <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a15 15 0 0 1-3 3.7M6.2 6.2C3.4 8 2 12 2 12s3.6 7 10 7c1.4 0 2.6-.3 3.7-.8" />
                    )}
                  </svg>
                </button>
              </div>
            </label>
          </div>

          {registerMutation.isError && (
            <p className="register-error" role="alert">{registerMutation.error.message}</p>
          )}

          <p className="register-terms">
            {t('termsIntro')} <a href="#terms">{t('terms')}</a> {t('and')} <a href="#privacy">{t('privacy')}</a>
          </p>

          <button className="register-submit" type="submit" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? t('creatingAccount') : t('createAccount')}
          </button>
        </form>
      </section>
    </main>
  )
}
