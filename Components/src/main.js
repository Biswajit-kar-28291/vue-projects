

import { createApp } from 'vue'
import App from './App.vue'
const app= createApp(App)
// this is Globaly Registerd
import GlobalRegisterd from './components/GlobalRegisterd.vue'
app.component("GlobalRegisterd",GlobalRegisterd)
// upto this
// Now we can use any wehre this compnoent 

app.mount('#app')
