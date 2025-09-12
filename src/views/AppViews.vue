<script setup>
import ProduitsView from './ProduitsView.vue';
import Categories from './Categories.vue';
// import AddViews from './AddViews.vue';
import { ref,onMounted } from 'vue';

let productArray = ref([])

const emit = defineEmits(["reponse"])

onMounted(() =>{
const url = "https://dummyjson.com/products";
fetch(url)
.then(reponse => reponse.json())
.then((data) =>{
    productArray.value = data.products
    emit('reponse',productArray.value)
    console.log(productArray.value);
    
})

})
</script>


<template>

<Categories :categorys="productArray" />
<ProduitsView :tab="productArray"/>
<!-- <AddViews :produite="productArray"/> -->
</template>


<style scoped>


</style>