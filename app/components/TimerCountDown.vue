<script setup>
const startingMinutes = 120;
let time = startingMinutes * 60;
const hours = ref(0);
const minutes = ref(0);
const seconds = ref(0);

onMounted(() => {
  setInterval(updateCountdown, 1000);
})



function updateCountdown() {
  hours.value = Math.floor(time / 3600);
  minutes.value = Math.floor((time - hours.value * 3600)/60);
  seconds.value = time % 60;

  if (time > 0) {
    time--;
  }

  else return;
}

</script>

<template>
  <main>
    <h1 class="countdown">{{ hours }} : {{minutes}} : {{ seconds }}</h1>
  </main>
</template>

<style scoped>
h1{
  font-size: 2rem;
  color: var(--tertiary-color);
  font-weight: 600;
  font-family: 'Orbitron';
}
</style>