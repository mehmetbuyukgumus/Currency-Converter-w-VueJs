<script setup>
import { ref, watch } from "vue";
import LabelCurrency from "./components/LabelCurrency.vue";
import currencyPrice from "./services/apiCall";

const basePrice = ref(null);
const baseCurrency = ref("USD");
const targetCurrency = ref("USD");
const baseAmount = ref(null);
const targetAmount = ref(null);

const fetchBaseCurrencyPrice = async (baseCurrency, targetCurrency) => {
  const res = await currencyPrice(baseCurrency, targetCurrency);
  basePrice.value = res.data[targetCurrency];
};

const handleBaseCurrency = (currency) => {
  baseCurrency.value = currency;
};

const handleTargetCurrency = (currency) => {
  targetCurrency.value = currency;
};

watch(baseAmount, () => {
  fetchBaseCurrencyPrice(baseCurrency.value, targetCurrency.value);
});

watch(baseAmount, () => {
  targetAmount.value = baseAmount.value * basePrice.value;
});
watch(targetAmount, () => {
  baseAmount.value = targetAmount.value * basePrice.value;
});
</script>

<template>
  <div class="app">
    <div class="container">
        <div class="title">
          <h1>Currecy Converter</h1>
        </div>
        <div class="converter-box">
          <input type="number" v-model="baseAmount" />
          <LabelCurrency @selected-currency="handleBaseCurrency" />
          <LabelCurrency @selected-currency="handleTargetCurrency" />
          <input type="number" v-model="targetAmount" />
        </div>
    </div>
  </div>
</template>

<style scoped>
  .app{
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .container {
    display: flex;
    flex-direction: column;
    width: 50vw;
    height: 70vh;
    align-items: center;
    justify-content: center;
    border-radius: 20px;
    border: 1px solid;
    box-shadow: 0 4px 29px rgba(0, 0, 0, 0.15);
  }
  .title{
    display: flex;
    justify-content: center;
    margin-bottom: 15px;
  }

  .converter-box {
    display: flex;
    gap: 5px;
  }

</style>
