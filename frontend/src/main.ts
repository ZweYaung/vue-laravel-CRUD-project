import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import axios from 'axios' 

axios.defaults.baseURL = 'http://localhost:8000' // your Laravel API
axios.defaults.withCredentials = true // needed for Sanctum SPA auth
axios.defaults.withXSRFToken = true

const app = createApp(App)
const pinia = createPinia() //optional

app.use(router)
app.use(pinia)

app.mount('#app')
