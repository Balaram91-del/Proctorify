<script setup>
const options = ref(["vue", "apriciation", "GDP per Capita"])
</script>
<template>
  <div class="radio-input-wrapper">
    <label class="label" v-for="(option, index) in options" :key="index">
      <input
        :value="option"
        name="value-radio"
        id="value-2"
        class="radio-input"
        type="radio"
      />
      <div class="radio-design"></div>
      <div class="label-text">{{ option }}</div>
    </label>
    <!-- <label class="label">
      <input
        value="value-3"
        name="value-radio"
        id="value-3"
        class="radio-input"
        type="radio"
      />
      <div class="radio-design"></div>
      <div class="label-text">Earth</div>
    </label>
    <label class="label">
      <input
        value="value-4"
        name="value-radio"
        id="value-4"
        class="radio-input"
        type="radio"
      />
      <div class="radio-design"></div>
      <div class="label-text">Water</div>
    </label> -->
  </div>
</template>

<style scoped>
/* MAIN */
/* =============================================== */
.label {
  display: flex;
  align-items: center;
  border-radius: 100px;
  padding: 14px 16px;
  margin: 5px 0;
  cursor: pointer;
  transition: 0.3s;
}

.label:hover,
.label:focus-within,
.label:active {
  background: hsla(0, 0%, 80%, 0.14);
}

.radio-input {
  position: absolute;
  left: 0;
  top: 0;
  width: 1px;
  height: 1px;
  opacity: 0;
  z-index: -1;
}

.radio-design {
  width: 22px;
  height: 22px;
  border-radius: 100px;
  background: linear-gradient(
    to right bottom,
    hsl(154, 97%, 62%),
    hsl(225, 97%, 62%)
  );
  position: relative;
}

.radio-design::before {
  content: "";
  display: inline-block;
  width: inherit;
  height: inherit;
  border-radius: inherit;
  background: hsl(0, 0%, 90%);
  transform: scale(1.1);
  transition: 0.3s;
}

.radio-input:checked + .radio-design::before {
  transform: scale(0);
}

.label-text {
  color: var(--secondary-color);
  margin-left: 14px;
  letter-spacing: 3px;
  transition: 0.3s;
  margin-left: 10px;
  font-size: 1.1rem;
  color: var(--secondary-color);
  font-family: "Comme";
}

.radio-input:checked ~ .label-text {
  color: var(--tertiary-color);
  font-weight: 600;
}
</style>
