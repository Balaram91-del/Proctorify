<script setup>
function topicGSSelected() {
  localStorage.setItem("test topic", "GS");
  navigateTo("/dashboard/test_series/GS/test_type");
}

function topicCSATSelceted() {
  localStorage.setItem("test topic", "CSAT");
  navigateTo("/dashboard/test_series/CSAT/test_type");
}
</script>

<template>
  <main>
    <div class="topic-holder">
      <div class="topic-container" @click="topicGSSelected">
        <div class="image-container">
          <img
            src="https://www.studyiq.com/articles/wp-content/uploads/2025/02/28112714/upsc-gs-paper-1-blog.png"
            alt="upsc-gs-image"
          />
        </div>
        <h2>UPSC GS</h2>
        <p>20 Half length Tests</p>
        <p>20 Full length Tests</p>
      </div>
      <div class="topic-container" @click="topicCSATSelceted">
        <div class="image-container">
          <img
            src="https://image.prepladder.com/prepladder/2021/09/28061219/Role-Of-CSAT-In-UPSC-Civil-Services-Prelims.png"
            alt=""
          />
        </div>
        <h2>CSAT</h2>
        <p>10 Half length Tests</p>
        <p>10 Full length Tests</p>
      </div>
    </div>
  </main>
</template>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: center;
  align-items: center;
}

.separator {
  font-family: "Funeral Sans";
  color: gray;
  width: 70%;
}

.topic-holder,
.subjects-holder {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  margin: 20px 0px;
}

.topic-container {
  width: 320px;
  margin: 30px;
  box-shadow: 9px 10px 30px -2px rgba(0, 0, 0, 0.45);
  border-radius: 20px;
  padding-bottom: 20px;
  transition: all 0.3s;
}

.image-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  border-radius: 10px;
}

.topic-holder div:hover {
  cursor: pointer;
  background-color: var(--secondary-color);
  transform: translateY(-10px);
  h2 {
    color: var(--primary-color);
  }

  img {
    width: 95%;
    margin-top: 10px;
  }
}

.topic-holder div img{
  height: 180px;
  width: 320px;
  border-radius: 20px;
  corner-shape: round round square square;
  transition: all 0.3s;
}

.topic-holder div h2,
.subjects-holder div h2 {
  font-family: "Funnel Sans";
  font-size: 1.4rem;
  padding: 10px;
  padding-bottom: 0;
  color: var(--secondary-color);
}

.topic-holder div p,
.subjects-holder div p {
  margin-top: 0;
  font-family: "Raleway";
  font-weight: 500;
  color: var(--tertiary-color);
  padding-left: 10px;
}
</style>
