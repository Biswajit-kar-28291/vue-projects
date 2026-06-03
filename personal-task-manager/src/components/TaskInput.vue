<script>
// import TaskCard from './TaskCard.vue';
// import FilterBar from './FilterBar.vue';
export default{
props:{
  nt:String,
  p:String
},
emits:
['nt','p','add'],
  // components:{
  //   TaskCard,
  //   FilterBar
  // },
  // data(){
  //   return{
  //   newtask:'',
  //   p:'',
  //   taska:[],
  //   c:0,
  //   val:'all'
  //   }
  // },
  // methods:{
  //   add(){

  //     if (this.newtask===""){
  //       console.log("no")
  //     }else{

  //       this.c++
        
  //     const task={
  //       id:this.c,
  //       name:this.newtask,
  //       p:this.p,
  //       status:false
  //     }
  //     this.taska.push(task)
  //     }
  //     this.newtask=""
  //   },
  //   dela(id){
  //     this.taska=this.taska.filter(taska => taska.id !== id )
  //   }
  // },
  // computed:{
  //   filttask(){
  //     if(this.val=='all'){
  //       return this.taska
  //     }
  //     if(this.val == 'done'){
  //       return this.taska.filter(taska=> taska.status== true)
  //     }
  //     if(this.val == 'active'){
  //       return this.taska.filter(taska=> taska.status== false)
  //     }
  //     if(this.val == 'high'){
  //       return this.taska.filter(taska=> taska.p== 'high')
  //     }
  //     if(this.val == 'modarate'){
  //       return this.taska.filter(taska=> taska.p== 'medium')
  //     }
  //     if(this.val == 'low'){
  //       return this.taska.filter(taska=> taska.p== 'low')
  //     }
  //     return this.taska
  //   }
  // }
}
</script>

<template>
  <div class="d-flex justify-content-center bg-dark pt-3">
    <div class="w-50">
      <div class="row g-3">

        <div class="col-7">
          <input
            type="text"
            class="form-control bg-dark-subtle"
            placeholder="Enter task..."
            :value="nt"
            @input="$emit('nt',$event.target.value)"
          />
        </div>

        <div class="col">
          <select class="form-select" :value="p" @change="$emit('p',$event.target.value)">
            <option value="high">🔴 High</option>
            <option value="medium" selected>🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
        </div>

        <div class="col">
          <!-- NOT a form, so button type="button" won't refresh page -->
          <button type="button" class="btn btn-warning w-100" @click="$emit('add')">
            Add
          </button>
        </div>
<!-- <FilterBar @filt="val=$event"/> -->
<!-- <TaskCard v-for="i in filttask" :task="i"  :key="i.id" @dt="dela"/> -->
      </div>
    </div>
  </div>
</template>

<style scoped>
input:focus {
  box-shadow: none;
}
</style>