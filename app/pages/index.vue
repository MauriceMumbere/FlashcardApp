<script setup lang="ts">
const data = await useFetch('/api/user/user')
</script>
<template>
    <h1 class="text-red-200">
       {{ data }}
    </h1>
</template>