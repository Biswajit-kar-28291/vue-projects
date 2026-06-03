<script>
export default{
    props:{
        name:String,
        age:Number
    },
}
</script>


<template>
    <!-- $emit use for event hande this call b which is use in app.vue -->
    <h3 @click="$emit('b')">Hi I am {{name }} and I am {{ age }} years old.</h3>
</template>

<style></style>