<template>
    <div class="d-flex justify-content-center bg-dark pt-3">
    <div class="w-50">
      <div class="row d-flex gap-2">
        <div class="col border w-25 text-white text-center">
            <h5>{{ all }}</h5>
            <h6>All</h6>
        </div>
        <div class="col border w-25 text-white text-center">
            <h5>{{ active }}</h5>
            <h6>Active</h6>
        </div>
        <div class="col border w-25 text-white text-center">
            <h5>{{ done }}</h5>
            <h6>Done</h6>
        </div>
        <div class="col border w-25 text-white text-center">
            <h5>{{ high }}</h5>
            <h6>High</h6>
        </div>
        <div class="col border w-25 text-white text-center">
            <h5>{{ medium }}</h5>
            <h6>Modarate</h6>
        </div>
        <div class="col border w-25 text-white text-center">
            <h5>{{ low }}</h5>
            <h6>Low</h6>
        </div>
        </div>
        </div>
        </div>
</template>

<script>
export default{
    props:{
        all:Number,
        active:Number,
        done:Number,
        medium:Number,
        high:Number,
        low:Number
    }
}
</script>