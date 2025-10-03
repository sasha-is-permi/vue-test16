<template>
  <div>
    <div class="grid grid-cols-5 gap-3 font-medium px-1 text-gray-700">
      <div>Метки</div>
      <div>Тип записи</div>
      <div>Логин</div>
      <div>Пароль</div>
      <div></div>
    </div>

    <div class="space-y-3 mt-2">
      <AccountItem v-for="acc in accounts" :key="acc.id" :account="acc" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAccountsStore } from '@/stores/accountsStore'
import AccountItem from './AccountItem.vue'

const store = useAccountsStore()
const { accounts } = storeToRefs(store)
</script>