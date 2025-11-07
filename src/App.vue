<template>
  <div id="app">
    <!--<h1 id="htitle">{{ message }}</h1>-->
    <!-- <test-buttom></test-buttom> -->
     <!-- <user-view></user-view> -->
      <!-- <question-view></question-view> -->
       <router-view></router-view>
  </div>
</template>


<script>
// import QuestionView from './views/element/QuestionView.vue';
// import TestButtom from './views/element/TestButtom.vue';
// import UserView from './views/element/UserView.vue';
export default {
  // components: { QuestionView },
  data() {
    return {
      message: "hello vue",
    };
  },
  methods: {
  },
};
</script>


<style>
#htitle {
  color: red;
}
</style>
