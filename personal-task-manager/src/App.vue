<template>
  <div class="bg-dark min-vh-100">
    <TaskInput :nt="nt" :p="p" @nt="nt=$event" @p="p=$event" @add="add" />
     <FilterBar @filt="val=$event"/>
     
    <StatsBar :all="all" :active="active" :done="done" :medium='medium' :low="low" :high="high"/>
    <TaskCard v-for="i in filttask" :key="i.id" :task="i" @dt="d"/>
  
  </div>
</template>

<script>
import TaskInput from './components/TaskInput.vue'
import FilterBar from './components/FilterBar.vue'
import TaskCard  from './components/TaskCard.vue'
import StatsBar from './components/StatsBar.vue';

export default {
  components: { TaskInput, FilterBar, TaskCard, StatsBar },
  data(){
    return{
      nt:'',
      p:'',
      l:[],
      cont:0,
      val:'all'
    }
  },
  methods:{
    add(){
      const val={
        id:this.cont,
        name:this.nt,
        p:this.p,
        status:false
      }
      if (this.nt===''){
        console.log("noe")
      }else{
        this.l.push(val)
        this.cont++
      }
      this.nt=''
    
    },
    d(id){
      this.l=  this.l.filter(l=>l.id!==id)
    }
  },
  computed:{
    all(){
        console.log(this.l.length)
      return this.l.length
      
    },
    done(){
      return this.l.filter(l=>l.status==true).length
    },
    active(){
      return this.l.filter(l=>l.status==false).length
    },
    high(){
      return this.l.filter(l=>l.p=='high').length
    },
    medium(){
      return this.l.filter(l=>l.p=='medium').length
    },
    low(){
      return this.l.filter(l=>l.p=='low').length
    },
    filttask(){
      if(this.val=='all'){
        return this.l
      }
      if(this.val == 'done'){
        return this.l.filter(l=> l.status== true)
      }
      if(this.val == 'active'){
        return this.l.filter(l=> l.status== false)
      }
      if(this.val == 'high'){
        return this.l.filter(l=> l.p== 'high')
      }
      if(this.val == 'modarate'){
        return this.l.filter(l=> l.p== 'medium')
      }
      if(this.val == 'low'){
        return this.l.filter(l=> l.p== 'low')
      }
      return this.l
    }
  }
    }

</script>