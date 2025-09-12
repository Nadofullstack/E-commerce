<script setup>
import ProduitsView from './ProduitsView.vue';
import Categories from './Categories.vue';
import { ref,onMounted } from 'vue';
let productArray = ref([])


onMounted(() =>{
const url = "https://dummyjson.com/products?limit=20";
fetch(url)
.then(reponse => reponse.json())
.then((data) =>{
    productArray.value = data.products
    console.log(productArray.value);
    
})

})
</script>


<template>

<Categories :tab="productArray" />
<ProduitsView :tab="productArray" />
</template>


<style scoped>


</style>