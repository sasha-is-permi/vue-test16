<template>
  <div class="grid grid-cols-5 gap-3 items-center">
    <!-- Метка -->
    <input
      type="text"
      :value="account.labelRaw"
      @input="onInputLabel(($event.target as HTMLInputElement).value)"
      @blur="onBlur('labelRaw', ($event.target as HTMLInputElement).value)"
      maxlength="50"
      :class="['p-2 border rounded', inputClass('labelRaw')]"
      placeholder="Метка"
    />

    <!-- Тип записи -->
    <select
      :value="account.type"
      @change="onSelect(($event.target as HTMLSelectElement).value)"
      class="p-2 border rounded"
    >
      <option value="LOCAL">Локальная</option>
      <option value="LDAP">LDAP</option>
    </select>

    <!-- Логин -->
    <input
      type="text"
      :value="account.login"
      @input="onInput('login', ($event.target as HTMLInputElement).value)"
      @blur="onBlur('login', ($event.target as HTMLInputElement).value)"
      maxlength="100"
      :class="['p-2 border rounded', inputClass('login')]"
      placeholder="Значение"
    />

    <!-- Пароль -->
    <template v-if="account.type === 'LOCAL'">
      <div class="relative">
        <input
          :type="showPass ? 'text' : 'password'"
          :value="account.password ?? ''"
          @input="onInput('password', ($event.target as HTMLInputElement).value)"
          @blur="onBlur('password', ($event.target as HTMLInputElement).value)"
          maxlength="100"
          :class="['p-2 border rounded w-full pr-9', inputClass('password')]"
          placeholder="Пароль"
        />
        <button
          type="button"
          class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          @click="showPass = !showPass"
          :aria-label="showPass ? 'Скрыть пароль' : 'Показать пароль'"
        >
          <svg v-if="showPass" width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 5C7 5 2.73 8.11 1 12c1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7Zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z" fill="currentColor"/>
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M2 5.27 3.28 4 20 20.72 18.73 22l-2.45-2.45A12.1 12.1 0 0 1 12 19c-5 0-9.27-3.11-11-7a12.8 12.8 0 0 1 5.41-5.86L2 5.27Zm6.11 6.11a3.9 3.9 0 0 0 5.51 5.51l-5.51-5.51ZM12 7a5 5 0 0 1 5 5c0 .58-.1 1.13-.29 1.64l-6.35-6.35C10.87 7.1 11.42 7 12 7Z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </template>
    <template v-else>
<div class="text-gray-400 italic">—</div>
    </template>

    <!-- Кнопка удаления -->
    <button
      class="text-red-500 hover:text-red-700 p-1 justify-self-start"
      @click="remove"
      aria-label="Удалить запись"
      title="Удалить"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M6 7h12l-1 14H7L6 7Zm3-3h6l1 2H8l1-2Z" stroke="currentColor" stroke-width="1.5"/>
        <path d="M9 10v8M12 10v8M15 10v8" stroke="currentColor" stroke-width="1.5"/>
      </svg>
    </button>
  </div>

  <div v-if="hasErrors" class="grid grid-cols-5 gap-3 mt-1 text-xs text-red-600">
    <span v-if="account.errors?.labelRaw">{{ account.errors.labelRaw }}</span>
    <span></span>
    <span v-if="account.errors?.login">{{ account.errors.login }}</span>
    <span v-if="account.errors?.password">{{ account.errors.password }}</span>
    <span></span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAccountsStore, type Account } from '@/stores/accountsStore'

const props = defineProps<{ account: Account }>()
const store = useAccountsStore()
const showPass = ref(false)

function inputClass(field: string) {
  return props.account.errors?.[field]
    ? 'border-red-500 focus:border-red-600'
    : 'border-gray-300 focus:border-blue-500'
}

const hasErrors = computed(() => {
  return !!(props.account.errors && Object.keys(props.account.errors).length > 0)
})

function remove() {
  store.removeAccount(props.account.id)
}

function onBlur(field: keyof Account, value: string) {
  store.updateAccount(props.account.id, { [field]: value } as Partial<Account>)
  store.validateAccount(props.account)
  store.saveToStorage()
}

function onInputLabel(val: string) {
  store.updateAccount(props.account.id, { labelRaw: val })
}

function onInput(field: keyof Account, val: string) {
  store.updateAccount(props.account.id, { [field]: val } as Partial<Account>)
}

function onSelect(val: string) {
  store.updateAccount(props.account.id, {
    type: val as Account['type'],
    password: (val as Account['type']) === 'LOCAL' ? (props.account.password ?? '') : null,
  })
  store.validateAccount(props.account)
  store.saveToStorage()
}
</script>