<template>
  <div class="min-h-full bg-gray-50">

 <div class="container mx-auto max-w-5xl py-10 px-4">
      <AccountForm />
    </div>
  </div>
</template>

<script setup lang="ts">
import AccountForm from '@/components/AccountForm.vue'
import { useAccountsStore } from '@/stores/accountsStore'

const store = useAccountsStore()
store.loadFromStorage()
</script>