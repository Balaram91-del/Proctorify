<script setup>
import { useTestResult } from "~/stores/testResults";

const store = useTestResult();

const score = store.userTestResult.score;
const correctAnswers = store.userTestResult.correctAnswers;
const wrongAnswers = store.userTestResult.wrongAnswers;
const questionsSkipped = store.userTestResult.questionsSkipped;

// const fullMarks = localStorage.getItem("test type") === "Full Length Test" ? 100 : 50;

const percentage = ((correctAnswers / 15) * 100).toFixed(2);

const accuracy = ((correctAnswers / (correctAnswers + wrongAnswers)) * 100).toFixed(2);
</script>

<template>
  <main>
    <header>
      <h1>Your Test Analysis Report</h1>
    </header>
    <div class="analysis-container">
      <div class="type-of-analysis">
        <!-- <h1>Overall Test Analysis</h1> -->
        <h1>Analysis by Difficulty of questions:</h1>
        <div class="radio-inputs">
          <label class="radio">
            <input type="radio" name="radio" checked="" />
            <span class="name">Overall</span>
          </label>
          <label class="radio">
            <input type="radio" name="radio" />
            <span class="name">Easy</span>
          </label>
          <label class="radio">
            <input type="radio" name="radio" />
            <span class="name">Medium</span>
          </label>
          <label class="radio">
            <input type="radio" name="radio" />
            <span class="name">Hard</span>
          </label>
        </div>
      </div>
      <div class="test-analysis-container">
        <div class="doughnut-chart-container">
          <DoughnutChart
            :correct-answers="correctAnswers"
            :wrong-answers="wrongAnswers"
            :not-attempted="questionsSkipped"
          />
        </div>
        <div class="test-report">
          <h1>Avg. time per question: <span>1.4 mins</span></h1>
          <h1>
            Your Score: <span> {{ score }}</span>
          </h1>
          <progress :value="score" max="15"></progress>
          <h1>
            Your Percentage: <span>{{ percentage }}%</span>
          </h1>
          <progress :value="percentage" max="100"></progress>
          <h1>
            Your Accuracy: <span>{{ accuracy }}</span>
          </h1>
          <progress :value="accuracy" max="100"></progress>
        </div>
      </div>
    </div>
    <button class="secondary-btn">Download Report</button>
    <footer>this will have footer</footer>
  </main>
</template>

<style scoped>
progress {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 8px;
  border-radius: 10px;
  overflow: hidden;
}

progress::-webkit-progress-bar {
  background-color: var(--secondary-color);
  color: var(--tertiary-color);
  border-radius: 10px;
}

progress::-webkit-progress-value {
  background-color: var(--tertiary-color);
  background: #fd4520;
  background: linear-gradient(315deg, #fd4520, #ff083b);
}

main {
  display: flex;
  flex-direction: column;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 30px;
  margin: 20px 0px;
}

header {
  background: #fd4520;
  background: linear-gradient(315deg, #fd4520, #ff083b);
  width: 80%;
  border-radius: 20px;
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: "KoHo";
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--primary-color);
}

.analysis-container {
  width: 80%;
  box-shadow: 9px 10px 30px -2px rgba(0, 0, 0, 0.45);
  border-radius: 20px;
  padding: 15px 25px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  gap: 20px;
}

.type-of-analysis {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}

.type-of-analysis h1 {
  font-family: "KoHo";
  font-size: 1.4rem;
  color: var(--secondary-color);
}

.radio-inputs {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  border-radius: 0.5rem;
  /* background-color: #eee; */
  box-sizing: border-box;
  box-shadow: 9px 10px 30px -2px rgba(0, 0, 0, 0.45);
  padding: 0.25rem;
  width: 300px;
  /* font-size: 14px; */
  font-family: "Inter";
}

.radio-inputs .radio {
  flex: 1 1 auto;
  text-align: center;
}

.radio-inputs .radio input {
  display: none;
}

.radio-inputs .radio .name {
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  border: none;
  padding: 0.2rem 0;
  color: var(--secondary-color);
  transition: all 0.15s ease-in-out;
}

.radio-inputs .radio input:checked + .name {
  background-color: var(--secondary-color);
  color: var(--primary-color);
  font-weight: 600;
}

/* Hover effect */
.radio-inputs .radio:hover .name {
  background-color: rgba(255, 255, 255, 0.05);
}

/* Animation */
.radio-inputs .radio input:checked + .name {
  position: relative;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  animation: select 0.3s ease;
}

@keyframes select {
  0% {
    transform: scale(0.95);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

/* Particles */
.radio-inputs .radio input:checked + .name::before,
.radio-inputs .radio input:checked + .name::after {
  content: "";
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--tertiary-color);
  opacity: 0;
  animation: particles 0.5s ease forwards;
}

.radio-inputs .radio input:checked + .name::before {
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
}

.radio-inputs .radio input:checked + .name::after {
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
}

@keyframes particles {
  0% {
    opacity: 0;
    transform: translateX(-50%) translateY(0);
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateX(-50%) translateY(var(--direction));
  }
}

.radio-inputs .radio input:checked + .name::before {
  --direction: -10px;
}

.radio-inputs .radio input:checked + .name::after {
  --direction: 10px;
}

.test-analysis-container {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  align-items: center;
  justify-content: space-between;
}

.test-report {
  font-family: "Funnel Sans";
  font-size: 1.3rem;
}
</style>
