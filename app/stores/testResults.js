import { defineStore } from "pinia";
import { ref } from "vue";

export const useTestResult = defineStore("testResult", () => {
  const userTestResult = ref({
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    questionsSkipped: 0,
  });

  function setTestStats(score, correctAnswers, wrongAnswers, questionsSkipped) {
    userTestResult.value.score = score;
    userTestResult.value.correctAnswers = correctAnswers;
    userTestResult.value.wrongAnswers = wrongAnswers;
    userTestResult.value.questionsSkipped = questionsSkipped;
  }

  return { userTestResult, setTestStats };
});