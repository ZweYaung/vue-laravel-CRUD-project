import { defineStore } from 'pinia'
import axios from 'axios'
import router from '@/router'
import { useRouter } from 'vue-router'
// @ts-ignore
import * as bootstrap from 'bootstrap'

const userouter = useRouter()

export const userEmployeeStore = defineStore('employee', {
  state: () => ({
    addEmployeeData: {
      name: '',
      email: '',
      position: '',
      salary: '',
    },
    employeeData: [] as Array<{
      id: number
      name: string
      email: string
      position: string
      salary: number
    }>,
    editEmployeeData: {
      id: '',
      name: '',
      email: '',
      position: '',
      salary: '',
    },
    successMessage: '',
    errors: {} as Record<string, string[]>,
  }),
  actions: {
    async addEmployee() {
      console.log(this.addEmployeeData)
      this.errors = {}
      try {
        const response = await axios.post('api/employee/add', this.addEmployeeData)

        this.addEmployeeData = {
          name: '',
          email: '',
          position: '',
          salary: '',
        }

        this.successMessage = response.data.message
        setTimeout(() => {
          this.successMessage = ''
        }, 3000) // hide after 3s
        console.log(this.successMessage)

        // Immediately update frontend list
        this.employeeData.push(response.data.employee)
      } catch (e: any) {
        if (e.response && e.response.status === 422) {
          this.errors = e.response.data.errors
          console.log('Validation errors:', this.errors)
        } else {
          console.error('Unexpected error:', e)
        }
      }
    },
    async getEmployeeData() {
      try {
        const response = await axios.get('api/employee/get')

        this.employeeData = response.data.employee
        console.log(this.employeeData)
      } catch (error) {
        console.error(error)
      }
    },
    async getEditData(employeeId: number) {
      try {
        const response = await axios.get(`api/employee/edit/${employeeId}`)
        this.editEmployeeData = response.data.employee  // assuming Laravel returns it as "employee"
        console.log("Edit data loaded:", this.editEmployeeData)
      } catch (e:any) {
        console.error("Failed to fetch edit data:", e)
      }
    },
    async removeEmployee(employeeId: number) {
      // this.successMessage = ''
      try {
        const response = await axios.delete(`api/employee/delete/${employeeId}`)
        // console.log('delete success')

        this.successMessage = response.data.message
        setTimeout(() => {
          this.successMessage = ''
        }, 3000) // hide after 3s
        console.log(this.successMessage)

        // Remove the deleted employee from the state
        this.employeeData = this.employeeData.filter((emp) => emp.id !== employeeId)
      } catch (e: any) {
        console.log(e)
      }
    },
    async updateEmployee() {
      this.errors = {};
      const id = this.editEmployeeData.id
      try {
        const response = await axios.post(`api/employee/update/${id}`, this.editEmployeeData)

        this.successMessage = response.data.message
        setTimeout(() => {
          this.successMessage = ''
        }, 3000) // hide after 3s

        router.push('/dashboard');
        await this.getEmployeeData();

      } catch (e:any) {
        if (e.response && e.response.status === 422) {
          this.errors = e.response.data.errors
          console.log('Validation errors:', this.errors)
        } else {
          console.error('Unexpected error:', e)
        }
      }
    },
    goToEdit(employeeId: number) {
      router.push({ name: 'edit', params: { id: employeeId } })
    },
    resetForm() {
      this.addEmployeeData = {
        name: '',
        email: '',
        position: '',
        salary: '',
      }
    },
  },
})
