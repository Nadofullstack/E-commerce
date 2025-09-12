<script setup>
import { ref } from 'vue';
import NavHeader from './components/NavHeader.vue';

</script>


<template>
    {{ array }}
<NavHeader />

<RouterView/>
</template>


<style scoped>


</style>