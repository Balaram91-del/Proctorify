<script setup>
const testTopic = localStorage.getItem("test topic");

function halfLengthTestSelected() {
  navigateTo(`/dashboard/test_series/${testTopic}/half_length_test/testList`);
  localStorage.setItem("test type", "Half Length Test")
}

function fullLengthTestSelected() {
  window.alert(localStorage.getItem("test topic"));
  window.alert(localStorage.getItem("test type"));
  navigateTo(`/dashboard/test_series/${testTopic}/full_length_test/testList`);
  localStorage.setItem("test type", "Full Length Test");
}
</script>

<template>
  <main>
    <div class="test-type-container">
      <div class="test-type" @click="halfLengthTestSelected">
        <div class="image-container">
          <img
            width="64"
            height="64"
            src="https://img.icons8.com/arcade/64/test.png"
            alt="test"
          />
        </div>
        <div class="info-container">
          <h1>Half Length Test</h1>
          <p><span> 20</span> Tests</p>
          <p><span>1.5</span> hours</p>
          <p><span>25</span> Questions</p>
        </div>
      </div>
      <div class="test-type" @click="fullLengthTestSelected">
        <div class="image-container">
          <img
            width="64"
            height="64"
            src="https://img.icons8.com/arcade/64/test.png"
            alt="test"
          />
        </div>
        <div class="info-container">
          <h1>Full Length Test</h1>
          <p><span> 20</span> Tests</p>
          <p><span>3</span> hours</p>
          <p><span>50</span> Questions</p>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
main {
  width: 100%;
  height: 100%;
}

.test-type-container {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 40px;
  gap: 40px;
}

.test-type {
  width: 320px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 9px 10px 30px -2px rgba(0, 0, 0, 0.45);
  padding: 10px;
  border-radius: 10px;
  transition: all 0.3s;

  h1 {
    font-family: "Funnel Sans";
    font-size: 1.3rem;
  }

  p{
    font-family: 'Raleway';
    font-weight: 500;
  }
}

.test-type:hover{
  cursor: pointer;
  background-color: var(--secondary-color);
  color: var(--primary-color);
  transform: translateY(-10px);
}

/* .test-type h1 {
} */

/* .test-type p {
  font-family: "Raleway";
} */
</style>
