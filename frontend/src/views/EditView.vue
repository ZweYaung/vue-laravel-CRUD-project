<template>
    <div>
        <div class="d-flex justify-content-center align-items-center">
            <div class="col-10 col-sm-8 col-md-6 col-lg-4">
                <div class="card shadow p-4 my-5 mx-auto">
                    <div class="d-flex justify-content-start">
                        <RouterLink to="/dashboard" class="btn btn-secondary">Back</RouterLink>
                    </div>
                    <h4 class="text-center my-2">Edit page</h4>
                    <form @submit.prevent="employee.updateEmployee">
                        <div class="mb-3">
                            <label class="form-label">Name</label>
                            <input type="text" class="form-control" v-model="employee.editEmployeeData.name" />
                            <small v-if="employee.errors.name" class="text-danger mt-1">{{ employee.errors.name[0]
                                }}</small>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-control" v-model="employee.editEmployeeData.email" />
                            <small v-if="employee.errors.email" class="text-danger mt-1">{{ employee.errors.email[0]
                                }}</small>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Position</label>
                            <input type="text" class="form-control" v-model="employee.editEmployeeData.position" />
                            <small v-if="employee.errors.position" class="text-danger mt-1">{{
                                employee.errors.position[0]
                                }}</small>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Salary</label>
                            <input type="number" class="form-control" v-model="employee.editEmployeeData.salary" />
                            <small v-if="employee.errors.salary" class="text-danger mt-1">{{ employee.errors.salary[0]
                            }}</small>
                        </div>

                        <button type="submit" class="btn btn-primary w-100">Save Changes</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useRoute } from 'vue-router'
import { onMounted } from 'vue';
import { userEmployeeStore } from '../store/employee';

const employee = userEmployeeStore();
const route = useRoute()

onMounted(() => {
    const editId = Number(route.params.id) // 👈 get id from URL
    employee.getEditData(editId)
    console.log(editId)
})

</script>

<style lang="stylus" scoped>

</style>
