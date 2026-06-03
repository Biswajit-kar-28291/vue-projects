<script>
export default{
    data(){
        return {
            hi:""
        }
    }
}
</script>

<template>
    <input v-model="hi">
    <p>{{ hi }}</p>
</template>

<style></style>