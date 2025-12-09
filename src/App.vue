

<template>
  <div>
    <h1> {{welcome_message}} </h1>
    <p> Counter : {{counter}} </p>
    <button v-on:click= "increment"> Add One </button>
 
    <p v-if = "counter >= 5 ">Big number></p>
    <p v-else>Little number </p>
  </div>  

</template>

<script> 
export default {
 data () {
  return {
    welcome_message: "hello world!",
    counter : 0
  }
 },
 method: {
  increment () {
    this.counter ++;
  }
 }
}

</script>

<style scoped> 

</style>

  
