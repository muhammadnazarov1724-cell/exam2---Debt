import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: {
      welcome: 'Добро пожаловать, Абуумар!', netBalance: 'Чистый итог', owedToYou: 'Мне должны', youOwe: 'Я должен',
      overview: 'Обзор долгов по месяцам', lent: 'Одолжено (мне должны)', borrowed: 'Заимствовано (я должен)',
      recentPayments: 'Последние платежи', incoming: 'Входящие', outgoing: 'Исходящие', dashboard: 'Панель управления',
      debts: 'Долги', archive: 'Архив', contacts: 'Контакты', folders: 'Папки', users: 'Пользователи', profile: 'Профиль',
      search: 'Поиск', addDebt: 'Добавить долг', allActivity: 'Вся активность', viewAll: 'Все платежи', month: 'Октябрь 2026',
      today: 'Сегодня', thisMonth: 'За этот месяц', balanceHint: 'Ваш текущий баланс', currency: 'сомони',
      footer: 'Управляйте долгами спокойно и просто',
    } },
    tg: { translation: {
      welcome: 'Хуш омадед, Абуумар!', netBalance: 'Бақияи умумӣ', owedToYou: 'Аз ман қарздоранд', youOwe: 'Ман қарздорам',
      overview: 'Шарҳи қарзҳо аз рӯи моҳ', lent: 'Қарз дода шуд (аз ман қарздоранд)', borrowed: 'Қарз гирифта шуд (ман қарздорам)',
      recentPayments: 'Пардохтҳои охирин', incoming: 'Воридот', outgoing: 'Хориҷот', dashboard: 'Панели идоракунӣ',
      debts: 'Қарзҳо', archive: 'Бойгонӣ', contacts: 'Тамосҳо', folders: 'Ҷузвдонҳо', users: 'Истифодабарандагон', profile: 'Профил',
      search: 'Ҷустуҷӯ', addDebt: 'Иловаи қарз', allActivity: 'Ҳамаи фаъолият', viewAll: 'Ҳамаи пардохтҳо', month: 'Октябри 2026',
      today: 'Имрӯз', thisMonth: 'Дар ин моҳ', balanceHint: 'Бақияи ҷории шумо', currency: 'сомонӣ',
      footer: 'Қарзҳоро осон ва ором идора кунед',
    } },
    en: { translation: {
      welcome: 'Welcome back, Abuumar!', netBalance: 'Net balance', owedToYou: 'Owed to you', youOwe: 'You owe',
      overview: 'Debt overview by month', lent: 'Lent (owed to you)', borrowed: 'Borrowed (you owe)',
      recentPayments: 'Recent payments', incoming: 'Incoming', outgoing: 'Outgoing', dashboard: 'Dashboard',
      debts: 'Debts', archive: 'Archive', contacts: 'Contacts', folders: 'Folders', users: 'Users', profile: 'Profile',
      search: 'Search', addDebt: 'Add debt', allActivity: 'All activity', viewAll: 'All payments', month: 'October 2026',
      today: 'Today', thisMonth: 'This month', balanceHint: 'Your current balance', currency: 'somoni',
      footer: 'Manage debts simply and calmly',
    } },
  },
  lng: 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
})

export default i18n
