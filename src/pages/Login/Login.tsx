import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useLogin } from '../../hooks/useLogin'
import '../Register/register.css'

type LoginFields = {
  email: string
  password: string
}

export default function Login() {
  const { t } = useTranslation()
  const loginMutation = useLogin()

  const [form, setForm] = useState<LoginFields>({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)

  function handleChange(field: keyof LoginFields, event: ChangeEvent<HTMLInputElement>) {
    const value = event.currentTarget.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const info = {
      email: form.email,
      password: form.password,
    }

    loginMutation.mutate(info)
  }

  return (
    <main className="register-page">
      <section className="register-card" aria-labelledby="login-title">
        <div className="register-logo" aria-label="ADL 5:8">
          <svg viewBox="0 0 48 42" aria-hidden="true">
            <path d="M24 5v28M12 10h24M24 8 9 13m15-5 15 5M9 13l-6 11h12L9 13Zm30 0-6 11h12l-6-11ZM19 34h10M16 38h16" />
            <path d="M3 24c1 5 11 5 12 0m18 0c1 5 11 5 12 0" />
          </svg>
          <span>ADL 5:8</span>
        </div>

        <div className="register-heading-row">
          <h1 id="login-title">{t('loginTitle')}</h1>
          <Link to="/register" className="register-login-link">
            {t('noAccount')}
          </Link>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-fields">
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
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder={t('passwordPlaceholder')}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={(event) => handleChange('password', event)}
                  required
                />

                <button
                  className="password-visibility"
                  type="button"
                  aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? '◉' : '◎'}
                </button>
              </div>
            </label>
          </div>

          {loginMutation.isError && (
            <p className="register-error" role="alert">
              {t('loginError')}
            </p>
          )}

          <button
            className="register-submit"
            type="submit"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? t('loggingIn') : t('loginButton')}
          </button>
        </form>
      </section>
    </main>
  )
}