<script setup>
const client = useSupabaseClient();
const tests = ref([]);
const testTopic = "GS";
const testType = "half_length_test";
const isLoading = ref(true);

function testSelected(testDescription) {

  localStorage.setItem("test name", testDescription);
  navigateTo(`/dashboard/test_series/GS/half_length_test/${testDescription}/test`);
}

onMounted(async() => {
  const { data, error } = await client
    .from("Tests")
    .select(
      `
    id,
    test_description,
    Test_Type!inner (
      test_type,
      Test_Topic!inner (
        test_topic
      )
    )
  `
    )
    .eq("Test_Type.test_type", "Half Length Test")
    .eq("Test_Type.Test_Topic.test_topic", "GS");

  if (error) {
    console.error(error);
  } else {
    tests.value = data;
    isLoading.value = false;
  }
})

async function loadTestList() {
  const { data, error } = await client
    .from("Tests")
    .select(
      `
    id,
    test_description,
    Test_Type!inner (
      test_type,
      Test_Topic!inner (
        test_topic
      )
    )
  `
    )
    .eq("Test_Type.test_type", "Half Length Test")
    .eq("Test_Type.Test_Topic.test_topic", "GS");

  if (error) {
    console.error(error);
  } else {
    tests.value = data;
    console.log("Test list:", tests);
  }
}
</script>

<template>
  <main>
    <h1 class="header">Tests</h1>
    <div v-if="isLoading" class="loader-container">
      <Loader/>
    </div>
    <div v-else class="test-list-container">
      <div class="test-search-container">
        <div class="search-bar-container">
          <input type="text" placeholder="search test.." />
            <i class="ri-search-ai-line"></i>
        </div>
      </div>
      <button v-for="(test, index) in tests" :key="index" @click="testSelected(test.test_description)">
        <div class="test-name">
          <p class="test-description">{{ test.test_description }}</p>
        </div>
        <div class="test-stats">
          <p class="test-date">8-01-25</p>
          <p class="test-status">Attempted</p>
          <p class="test-score">Score: 75%</p>
        </div>
      </button>

    </div>
  </main>
</template>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.header {
  font-family: "Funnel Sans";
  font-size: 2rem;
  font-weight: 500;
}

.test-list-container {
  width: 80%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px gray solid;
  padding: 20px;
}

.test-search-container{
  width: 100%;
  display: flex;
  justify-content: start;
}

.search-bar-container {
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px var(--secondary-color) solid;
  border-radius: 20px;
  padding: 5px 15px;
  height: 40px;
}

.search-bar-container input {
  font-family: "Inter";
  color: var(--secondary-color);
}

.search-bar-container input:focus {
  outline: none;
}

.search-bar-container i {
  color: var(--tertiary-color);
}

.test-list-container button {
  /* background-color: transparent;
  border: 2px solid var(--secondary-color); */
  padding: 10px 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.3s;
  color: var(--secondary-color);
  /* box-shadow: 8px 10px 30px 0 rgba(22,45,61,0.2); */
  background-color: white;
  margin-top: 20px;
  width: 100%;
}

.test-list-container button:hover{
  background-color: var(--secondary-color);
  color: var(--primary-color);
  font-size: 1.1rem;
}

.test-name{
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Funnel Sans';
}

.test-stats{
  width: 33%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.test-status{
  font-family: 'Funnel Sans';
  font-weight: 500;
  color: green;
}

/* .test-list-container a p {
  font-family: "Raleway";
  font-weight: 500;
} */
</style>
