<script setup>
const client = useSupabaseClient();
const questions = ref([]);
const currentIndex = ref(0);
const isLoading = ref(true);
const userAnswers = ref({});
const questionsMarkedForReview = ref([]);
const showEndConfirmation = ref(false);
const endConfirmationMessage = ref("Are you sure you want to End the test ?");
const showButtonsInEndConfirmation = ref(true);

const testName = localStorage.getItem("test name");
const testType = localStorage.getItem("test type");
const testTopic = localStorage.getItem("test topic");

const store = useTestResult(); //Pinia Store: refer to "app\stores\testResults.js"

//Progress Calculation
const percentageCompleted = computed(() => {
  const total = questions.value.length;
  const attempted = Object.values(userAnswers.value).length;

  if (total === 0) return 0;
  return ((attempted / total) * 100).toFixed(2);
});

function optionSelected(questionID, optionID) {
  userAnswers.value[questionID] = optionID;
}

function markTheQuestionForReview(questionID) {
  questionsMarkedForReview.value.push(questionID);
  currentIndex.value++;
}

function isQuestionAttempted(questionID) {
  if (questionID in userAnswers.value) {
    return true;
  } else {
    return false;
  }
}

function isQuestionMarkedForReview(questionID) {
  if (questionsMarkedForReview.value.includes(questionID)) {
    return true;
  } else {
    return false;
  }
}

function saveAndNextFunction(questionID) {
  questionsMarkedForReview.value = questionsMarkedForReview.value.filter(
    (id) => id !== questionID
  );

  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++;
  }
}

onMounted(async () => {
  const { data, error } = await client
    .from("Questions")
    .select(
      `
      id,
      question_text,
      difficulty_level,
      Options (
        id,
        option_text,
        is_correct
      ),
      Tests!inner (
        test_description,
        Test_Type!inner (
          test_type,
          Test_Topic!inner (
            test_topic
          )
        )
      )
    `
    )
    .eq("Tests.test_description", testName)
    .eq("Tests.Test_Type.test_type", testType)
    .eq("Tests.Test_Type.Test_Topic.test_topic", testTopic);

  if (error) {
    console.error(error);
  } else {
    questions.value = data;
    isLoading.value = false;
  }
});

//code for timer countdown
const startingMinutes = testType === "Full Length Test" ? 120 : 60;
let time = startingMinutes * 60;
const hours = ref(0);
const minutes = ref(0);
const seconds = ref(0);

let timerInterval;

onMounted(() => {
  timerInterval = setInterval(updateCountdown, 1000);
});

function updateCountdown() {
  hours.value = Math.floor(time / 3600);
  minutes.value = Math.floor((time - hours.value * 3600) / 60);
  seconds.value = time % 60;

  if (time > 0) {
    time--;
  } else {
    clearInterval(timerInterval);

    endConfirmationMessage.value = "The time is over.";
    showButtonsInEndConfirmation.value = false;
    showEndConfirmation.value = true;
    setTimeout(() => {
      console.log("time is over..");
      endTest();
    }, 5000);
    return;
  }
}

//code for calculating score
const score = computed(() => {
  let total = 0;

  for (const [questionId, optionId] of Object.entries(userAnswers.value)) {
    const question = questions.value.find((q) => q.id == questionId);
    if (!question) continue;

    const option = question.Options.find((o) => o.id == optionId);
    if (option?.is_correct) {
      total++;
    }
  }

  return total;
});

const correctAnswers = score;

const noOfQuestionsAnsweredByUser = computed(() => {
  return Object.keys(userAnswers.value).length;
})

const wrongAnswers = computed(() => {
  return noOfQuestionsAnsweredByUser.value - correctAnswers.value;
});


const noOfQuestionsSkippedByUser = computed(() => {
  return questions.value.length - noOfQuestionsAnsweredByUser.value;
})

//code for ending test
function endTest() {
  store.setTestStats(score.value, correctAnswers.value, wrongAnswers.value, noOfQuestionsSkippedByUser.value)
  navigateTo(
    `/dashboard/test_series/GS/half_length_test/analysis`
  );
}

function handleAnomaly(payload) {
  console.log("Anomaly detected: ", payload);
  endTest();
}
</script>

<template>
  <div class="holder">
    <div v-if="showEndConfirmation" class="overlay">
      <div class="confirmation-container backdrop-blur-2xl">
        <h1>{{ endConfirmationMessage }}</h1>
        <div
          v-if="showButtonsInEndConfirmation"
          class="confirmation-btn-holder"
        >
          <button
            class="primary-btn bg-amber-50 text-blue-950"
            @click="showEndConfirmation = !showEndConfirmation"
          >
            Continue Test
          </button>
          <button class="secondary-btn" @click="endTest">Submit Test</button>
        </div>
        <div v-else class="test-ending-loader-holder">
          <Loader />
          <h1>Submitting the test..</h1>
        </div>
      </div>
    </div>
    <nav>
      <div class="logo-holder">
        <h1 class="logo">PHILOTOMIA</h1>
      </div>
      <button
        class="secondary-btn"
        @click="showEndConfirmation = !showEndConfirmation"
      >
        Finish Test
      </button>
    </nav>
    <main>
      <div v-if="isLoading" class="loader-holder">
        <Loader />
      </div>
      <div v-else class="content-container">
        <div class="question-options-container" v-if="questions.length">
          <div class="question-container">
            <h1>
              {{ currentIndex + 1 }}.
              {{ questions[currentIndex].question_text }}
            </h1>
          </div>

          <div class="option-container">
            <label
              class="label"
              v-for="option in questions[currentIndex].Options"
              :key="option.id"
            >
              <input
                :value="option.id"
                name="option"
                :id="option.id"
                class="radio-input"
                type="radio"
                :checked="userAnswers[questions[currentIndex].id] === option.id"
                @change="optionSelected(questions[currentIndex].id, option.id)"
              />
              <div class="radio-design"></div>
              <div class="label-text">{{ option.option_text }}</div>
            </label>
          </div>
        </div>

        <div class="proctoring-cemara-container">
          <div v-if="!showEndConfirmation">
            <ProctoringCamera @anomaly="handleAnomaly"/>
          </div>
        </div>

        <div class="btn-holder">
          <button class="primary-btn" @click="currentIndex--">Previous</button>
          <button
            class="tertiary-btn"
            @click="markTheQuestionForReview(questions[currentIndex].id)"
          >
            Mark for Review
          </button>
          <button
            class="primary-btn"
            @click="saveAndNextFunction(questions[currentIndex].id)"
          >
            Next
          </button>
        </div>
      </div>
      <div class="sidebar">
        <div class="timer-container">
          <h2>Time to Complete</h2>
          <p>
            <span>{{ hours }} : {{ minutes }} : {{ seconds }}</span>
          </p>
        </div>
        <div class="btn-instruction-container">
          <div>
            <button class="question-number-btn">1</button>
            <p>Not Attempted</p>
          </div>
          <div>
            <button class="question-number-btn text-red-50 bg-[#001f3d]">
              1
            </button>
            <p>Attempted</p>
          </div>
          <div>
            <button
              class="marked-for-review-question-number-btn rounded-[10px]"
            >
              1
            </button>
            <p>Marked For Review</p>
          </div>
        </div>
        <div class="progress-bar-container">
          <progress :value="percentageCompleted" :max="100"></progress>
          <p>{{ percentageCompleted }}%</p>
        </div>
        <div class="questions-number-container">
          <button
            :class="{
              'attempted-question-number-btn': isQuestionAttempted(question.id),
              'marked-for-review-question-number-btn':
                isQuestionMarkedForReview(question.id),
            }"
            class="question-number-btn"
            v-for="(question, index) in questions"
            :key="question.id"
            @click="currentIndex = index"
          >
            {{ index + 1 }}
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.holder {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.overlay {
  position: absolute;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.confirmation-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 9px 10px 30px -2px rgba(0, 0, 0, 0.45);
  background-color: var(--secondary-color);
  padding: 20px;
  border-radius: 10px;

  h1 {
    font-size: 1.5rem;
    font-family: "Funnel Sans";
    margin-bottom: 10px;
    color: var(--primary-color);
  }

  .confirmation-btn-holder {
    width: 85%;
    display: flex;
    align-items: center;
    justify-content: space-around;
  }

  .test-ending-loader-holder {
    width: 150px;
    height: 150px;
  }
}

nav {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 10px 30px;
  border-bottom: gray 1px solid;
}

main {
  display: flex;
  width: 100%;
  flex: 1;
}

.loader-holder {
  width: 100%;
  height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.content-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  box-sizing: border-box;
  padding: 20px;
  justify-content: space-between;
  font-family: "Comme";
}

.question-container {
  width: 100%;
  display: flex;
}

.question-container h1 {
  font-family: "Comme";
  font-size: 1.2rem;
  white-space: pre-line;
  font-weight: 500;
}

.option-container {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  font-size: 1.2rem;
  color: var(--secondary-color);
  font-family: "Comme";
}

/* .option-container div {
  margin: 5px 0px;
  display: flex;
  gap: 10px;
} */

.label {
  display: flex;
  align-items: center;
  border-radius: 100px;
  padding: 10px 16px;
  /* margin: 5px 0; */
  cursor: pointer;
  transition: 0.3s;
  gap: 10px;
  width: fit-content;
  font-family: "Comme";
  font-size: 1rem;
  font-weight: 400;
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
  /* letter-spacing: 3px; */
  transition: 0.3s;
  margin-left: 10px;
  font-family: "Comme";
  font-size: 1rem;
  font-weight: 400;
}

.radio-input:checked ~ .label-text {
  color: var(--tertiary-color);
  font-weight: 600;
}

.proctoring-cemara-container{
  width: 100%;
  display: flex;
  justify-content: flex-end;
}

.btn-holder {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-bottom: 20px;
}

.sidebar {
  width: 400px;
  border-left: 1px solid gray;
  height: 100%;
  display: flex;
  align-items: center;
  flex-direction: column;
  box-sizing: border-box;
  padding: 20px 0px;
}

.timer-container {
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border: 1px solid gray;
  border-radius: 10px;
  box-sizing: border-box;
  padding: 10px 0px;
}

.timer-container h2 {
  font-family: "Raleway";
}

.timer-container p {
  font-size: 2rem;
  font-family: "Orbitron";
  font-weight: 500;
}

.btn-instruction-container {
  width: 90%;
  padding: 10px 0px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  border: 1px solid gray;
  border-radius: 10px;
  margin-top: 15px;
}

.btn-instruction-container div {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* .btn-instruction-container div button{
  
} */

.attempted-question-instruction-btn {
  width: 20px;
  height: 40px;
  background-color: var(--secondary-color);
  color: var(--primary-color);
}

/* .btn-instruction-container div button{
  width: 8px;
  height: 8px;
} */

.btn-instruction-container div p {
  font-size: 0.8rem;
}

.progress-bar-container {
  margin: 15px 0px;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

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

.progress-bar-container p {
  font-family: "Raleway";
}

.questions-number-container {
  display: flex;
  width: 90%;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
}

.question-number-btn {
  width: 20px;
  height: 20px;
  border: 2px solid var(--secondary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px;
  padding: 20px;
  corner-shape: squircle;
  border-radius: 10px;
  font-family: "Inter";
}

.question-number-btn:hover {
  cursor: pointer;
  background-color: var(--secondary-color);
  color: var(--primary-color);
}

.attempted-question-number-btn {
  background-color: var(--secondary-color);
  color: var(--primary-color);
}

.marked-for-review-question-number-btn {
  position: relative;
  corner-shape: squircle scoop squircle squircle;
  width: 20px;
  height: 20px;
  border: 2px solid var(--secondary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px;
  padding: 20px;
  font-family: "Inter";
  background-color: var(--primary-color);
}

.marked-for-review-question-number-btn::after {
  content: "";
  position: absolute;
  right: 0;
  top: 0;
  width: 10px;
  height: 10px;
  border-radius: 10px;
  background: var(--tertiary-color);
  margin: -4px;
}
</style>
