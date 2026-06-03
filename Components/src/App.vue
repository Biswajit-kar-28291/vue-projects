<script>
import LocalRegisterd from './components/LocalRegisterd.vue'
import Props from './components/Props.vue';
import Vmodel from './components/Vmodel.vue';
export default{
  components:{
    LocalRegisterd,
    Props,
    Vmodel
  },
  data() {
    return {
      p: 16
    }
  }
}
</script>

<!-- That's the power of setup -->
<!-- <script setup>
import LocalRegisterd from './components/LocalRegisterd.vue'

</script> -->

<template>
  <LocalRegisterd/>

  <!-- this global look i not import any where in thi page  -->
<GlobalRegisterd/>

<div :style="{fontSize:p+'px'}">
  <!-- b called by porps.vue $emit  -->
<Props name="Biswajit Kar" age="42" @b="p +=1"/>
</div>

<Vmodel/>
</template>


