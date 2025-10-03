import { defineStore } from 'pinia'

export type AccountType = 'LOCAL' | 'LDAP'

export interface Label {
  text: string
}

export interface Account {
  id: string
  labels: Label[]
  labelRaw: string
  type: AccountType
  login: string
  password: string | null
  errors?: Record<string, string>
}

function genId() {
  return Math.random().toString(36).slice(2)
}

function parseLabels(raw: string): Label[] {
  return raw
    .split(';')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((text) => ({ text }))
}

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: [] as Account[],
  }),

  actions: {
    addAccount() {
      this.accounts.push({
        id: genId(),
        labels: [],
        labelRaw: '',
        type: 'LOCAL',
        login: '',
        password: '',
        errors: {},
      })
      this.saveToStorage()
    },

    updateAccount(id: string, update: Partial<Account>) {
      const account = this.accounts.find((a) => a.id === id)
      if (!account) return

      Object.assign(account, update)

      if ('labelRaw' in update) {
        account.labels = parseLabels(update.labelRaw ?? '')
      }
      if ('type' in update) {
        if (account.type === 'LDAP') {
          account.password = null
        } else if (account.password === null) {
          account.password = ''
        }
      }

      this.saveToStorage()
    },

    removeAccount(id: string) {
      this.accounts = this.accounts.filter((a) => a.id !== id)
      this.saveToStorage()
    },

    validateAccount(account: Account): boolean {
      const errors: Record<string, string> = {}

      const login = account.login?.trim() ?? ''
      const labelRaw = account.labelRaw ?? ''

      if (!login) errors.login = 'Логин обязателен'
      if (login.length > 100) errors.login = 'Максимум 100 символов'

      if (account.type === 'LOCAL') {
        const password = account.password ?? ''
        if (!password) errors.password = 'Пароль обязателен'
        if (password.length > 100) errors.password = 'Максимум 100 символов'
      }

      if (labelRaw.length > 50) errors.labelRaw = 'Максимум 50 символов'

      account.errors = errors
      return Object.keys(errors).length === 0
    },

    loadFromStorage() {
      const raw = localStorage.getItem('accounts')
      if (!raw) return

      try {
        const parsed = JSON.parse(raw) as Partial<Account>[]
        this.accounts = parsed.map((a) => {
          const type: AccountType = a.type === 'LDAP' ? 'LDAP' : 'LOCAL'
          const labels = Array.isArray(a.labels)
            ? (a.labels as Label[]).map((l) => ({ text: String(l.text ?? '').trim() })).filter((l) => l.text)
            : []

          const labelRaw =
            typeof a.labelRaw === 'string' && a.labelRaw.length > 0
              ? a.labelRaw
              : labels.map((l) => l.text).join('; ')

          return {
            id: String(a.id ?? genId()),
            labels,
            labelRaw,
            type,
            login: String(a.login ?? ''),
            password: type === 'LOCAL' ? String(a.password ?? '') : null,
            errors: {},
          }
        })
      } catch {
        this.accounts = []
      }
    },

    saveToStorage() {
      localStorage.setItem('accounts', JSON.stringify(this.accounts))
    },
  },
})