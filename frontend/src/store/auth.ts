import { defineStore } from 'pinia'
import axios from 'axios'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    loginData: {
      email: '',
      password: '',
    },
    registerData: {
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
    },
    user: {
      name: '',
      email: '',
    },
    addEmployee: {
      name: '',
      email: '',
      position: '',
      salary: '',
    },
    isLoggined: false,
    errors: {} as Record<string, string[]>, //object of strings
  }),
  getters: {
    // value: (state) => {
    //   return state.value
    // },
  },
  actions: {
    async login() {
      this.errors = {}
      try {
        // Step 1: Get CSRF cookie
        await axios.get('/sanctum/csrf-cookie')
        console.log('CSRF cookie set')

        // Step 2: Post registration
        const response = await axios.post('api/login', this.loginData)

        this.loginData = {
          email: '',
          password: '',
        }
        console.log('Login success', response.data)
        router.push({
          name: 'dashboard',
        })
      } catch (e: any) {
        if (e.response && e.response.status === 422) {
          this.errors = e.response.data.errors // store validation errors
          console.log('Validation errors:', this.errors)
        } else {
          console.error('Unexpected error:', e)
        }
      }
    },
    async register() {
      this.errors = {}
      try {
        // Step 1: Get CSRF cookie
        await axios.get('/sanctum/csrf-cookie')
        console.log('CSRF cookie set')

        // Step 2: Post registration
        const response = await axios.post('api/register', this.registerData)

        console.log(response.data)
        router.push({
          name: 'dashboard',
        })
      } catch (e: any) {
        if (e.response && e.response.status === 422) {
          this.errors = e.response.data.errors // store validation errors
          console.log('Validation errors:', this.errors)
        } else {
          console.error('Unexpected error:', encodeURI)
        }
        // console.log(error);
      }
    },
    async getUser() {
      try {
        const response = await axios.get('/api/user')
        this.user = response.data
        this.isLoggined = true
        console.log(this.user)
      } catch (error) {
        console.error(error)
      }
    },
    async logout() {
      try {
        const response = await axios.post('/api/logout')
        this.user = {
          name: '',
          email: '',
        }
        this.isLoggined = false
        router.push({
          name: 'login',
        })
        console.log(response.data)
      } catch (error) {
        console.error(error)
      }
    },
  },
})
