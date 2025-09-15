<script setup>
import { ref,defineProps, computed } from 'vue';

const props = defineProps({
    categorys : Array
})



const categories = computed(()=>{
    return[...new Set((props.categorys).map(el => el.category))]
})

console.log(categories);

</script>
<button class="flex flex-wrap justify-center gap-6 cursor-pointer">
   
  </button>

<template>

    <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 w-xs h-130  mt-40 ml-15">
        <div class=" focus:underline text-center p-5 border m-5 bg-blue-400 rounded-lg border border-gray-200 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800  text-white uppercase font-bold  transition duration-100 hover:cursor-pointer">
            
     
            <RouterLink to="/produits/categories/all" >All</RouterLink> 
        </div>
    <div class="cursor-pointer bg-blue-400   focus:underline text-center p-5 border m-5 rounded-lg border border-gray-200  text-white uppercase font-bold p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 " v-for="cat in categories" :key="cat">
      <RouterLink :to="`/produits/categories/${cat}`" class="bg-blue-400    display">{{cat}}</RouterLink>

    
    </div>
      
    </div>


</template>


<style scoped>

.display{
    background-color: bl;
}
</style>