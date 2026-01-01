<script setup>
import {ref, watch} from 'vue'

const currency = ref('USD')

const emit = defineEmits(['selected-currency'])

watch(currency, (newSelectedCurrency) => {
  emit('selected-currency', newSelectedCurrency)
})

</script>

<template>
  <select id="currency" name="currency" v-model="currency">
    <option value="USD">USD</option>
    <option value="EUR">EUR</option>
    <option value="TRY">TRY</option>
  </select>
</template>



