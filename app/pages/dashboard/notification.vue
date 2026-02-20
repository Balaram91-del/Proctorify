<script setup>
import RadioButton from "~/components/RadioButton.vue";
</script>

<template>
  <div class="content-holder">
    <div v-if="showEndConfirmation" class="overlay backdrop-blur-2xl">
      <div class="confirmation-container">
        <h1>Are you sure you want to End the test ?</h1>
        <div class="confirmation-btn-holder">
          <button class="tertiary-btn" @click="showEndConfirmation = !showEndConfirmation">Continue Test</button>
          <button class="primary-btn">Submit Test</button>
        </div>
      </div>
    </div>
    <div v-if="!showEndConfirmation" :class="{
      'background-blur':showEndConfirmation
    }">
      this is the notification page
      <Card />
      <PrimaryButton title="Sign In" />
      <input type="text" placeholder="Enter score" v-model="score" />
      <RadioButton />
      <DoughnutChart/>
    </div>
  </div>
</template>

<style scoped>
.content-holder {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.overlay {
  position: absolute;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.confirmation-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 9px 10px 30px -2px rgba(0, 0, 0, 0.45);
  padding: 20px;
  border-radius: 10px;
  background-color: black;

  h1 {
    font-size: 1.5rem;
    font-family: "Funnel Sans";
    margin-bottom: 10px;
  }

  .confirmation-btn-holder{
    width: 85%;
    display: flex;
    align-items: center;
    justify-content: space-around;
  }
}

.background-blur{
  filter: blur(5px);
}
</style>
