<template>
  <div class="bg-dark bg-gradient d-flex justify-content-center">
    <div class="row w-50 p-3">
        <div class="col">
            <h5 class="text-white">Filter:</h5>
        </div>
      <div class="col">
        
        <button type="button" class="btn btn-outline-secondary " @click="$emit('filt','all')">
            
          All
        </button>
      </div>
      <div class="col">
        <button type="button" class="btn btn-outline-secondary" @click="$emit('filt','active')">
          Active
        </button>
      </div>
      <div class="col">
        <button type="button" class="btn btn-outline-secondary" @click="$emit('filt','done')">
          Done
        </button>
      </div>
      <div class="col">
        <button type="button" class="btn btn-outline-secondary d-flex align-items-center gap-2" @click="$emit('filt','high')">
            <div style="background-color: red; border-radius: 50%; width: 10px; height: 10px;"></div>
          High
        </button>
      </div>
      <div class="col">
        <button type="button" class="btn btn-outline-secondary d-flex align-items-center gap-2" @click="$emit('filt','modarate')">
            <div style="background-color: orange; border-radius: 50%; width: 10px; height: 10px;"></div>
          Modarate
        </button>
      </div>
      <div class="col">
        <button type="button" class="btn btn-outline-secondary d-flex align-items-center gap-2" @click="$emit('filt','low')">
            <div style="background-color: green; border-radius: 50%; width: 10px; height: 10px;"></div>
          Low
        </button>
      </div>
    </div>
  </div>
</template>
<script>
</script>
