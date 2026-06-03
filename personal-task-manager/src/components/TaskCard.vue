<template>
  <div class="d-flex justify-content-center bg-dark mt-3">
    <div :class="{'w-50 border rounded p-3':!task.status,'opacity-50 w-50 border rounded p-3':task.status}">

      <div class="d-flex justify-content-between align-items-center">

        <div class="d-flex align-items-center gap-2">
          <input class="form-check-input" type="checkbox" id="checkDefault" v-model="task.status" @click="complete"/>
          <h6 :class="{'text-white mb-0':!task.status,'text-white opacity-25 mb-0 text-decoration-line-through': task.status}">{{task.name}}</h6>
        </div>

        <div class="d-flex gap-2">
          <button class="btn btn-outline-secondary text-white" @click="tog">{{ show ? 'V':'^' }}</button>
          <button class="btn btn-outline-secondary text-white" @click="$emit('dt', task.id)">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
              fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
              <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
            </svg>
          </button>
        </div>

      </div>

      <hr class="text-white" />

      <div class="d-flex align-items-center gap-2">
        <span class="badge bg-secondary rounded-pill">{{task.p}}</span>
        <h6 class="text-white mb-0">Task subtitle or notes</h6>
      </div>
      <div>
        <textarea name="" id="" v-if="show"></textarea>
      </div>

    </div>
  </div>
</template>
<script>
export default{
    props:{
        task:Object
    },
    data(){
        return{
            show:false,
        }
    },
    methods:{
        complete(){
            // this.t= !this.t
            this.task.status= !this.task.status
            // console.log(this.t)
            console.log(this.task.status)
            console.log(this.task)
        },
        tog(){
this.show= !this.show
        }
    }
}
</script>