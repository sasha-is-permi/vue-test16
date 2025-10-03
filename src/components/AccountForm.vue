<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">Учетные записи</h1>
      <button
        @click="add"
        class="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white rounded px-3 py-2"
      >
        <span class="text-xl mr-2 leading-none">+</span>
        Добавить
      </button>
    </div>

    <div class="bg-blue-50 text-sm text-blue-700 p-3 rounded flex items-start">
      <svg class="mr-2 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-1 7h2v2h-2V9Zm0 4h2v6h-2v-6Z" fill="#1e40af"/>
      </svg>
      Для указания нескольких меток для одной пары логин/пароль используйте разделитель <span class="font-semibold px-1">;</span>
    </div>

    <AccountList />
  </div>
</template>

<script setup lang="ts">
import { useAccountsStore } from '@/stores/accountsStore'
import AccountList from './AccountList.vue'

const store = useAccountsStore()
function add() {
  store.addAccount()
}
</script>