<script setup>
import { ref, defineProps, watch, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
const produite = ref([])

const product = ref([])
const route = useRoute()

onMounted(() => {
  const url = 'https://dummyjson.com/products/' + route.params.id
  fetch(url)
    .then((reponse) => reponse.json())
    .then((data) => {
      produite.value = data
      console.log(produite.value)
    })
})
</script>

<template>

<div  class=" m-10 h-30">


  <div  v-if="produite" class="  flex rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 w-300 m-auto h-150">
  
    <div class="bg-yellow-500 h-12 w-20 p-3 text-center text-white uppercase rounded-lg">{{ produite.category }}</div>
    <div class="w-100"><img :src="produite.thumbnail" alt="" /></div>
    <div class="text-center justify-center items-center texte">
      <div class="text-lg font-bold leading-tight text-gray-900 hover:underline dark:text-white m-5" >{{ produite.title }}</div>
      <div class="text-2xl font-extrabold leading-tight text-gray-900 dark:text-white">$ {{ produite.price }}</div>
      <div>{{ produite.description }}</div>

        <div class="flex">
            <div>
                <input type="number" class="inline-flex items-center rounded-lg  px-5 py-2.5 text-sm font-medium text-black  focus:outline-none focus:ring-4  dark:bg-primary-600  w-30  h-10 dark:hover:bg-primary-700 dark:focus:ring-primary-800 m-10   border-3 border-gray-200 ">
                   
            </div>
            
            <div>
                <button type="button" class="inline-flex items-center rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-yellow-500 focus:outline-none focus:ring-4  focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 m-10 cursor-pointer">
                      <svg class="-ms-2 me-2 h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6" />
                      </svg>
                      Add to cart
                    </button>
            </div>
        </div>
    </div>
  </div>
  </div>

</template>

<style scoped>
 .texte{

width: 700px;
display: flex;
flex-direction: column;
 }
</style>
