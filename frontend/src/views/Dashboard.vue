<template>
    <div>
        <h3>Dashboard</h3>
        <div class="d-flex justify-content-between align-items-center">
            <div>
                <p>Welcome back, {{ auth.user?.name }}</p>
                <p>{{ auth.user?.email }}</p>
            </div>
        </div>

        <div class="container py-4">
            <!-- Header Row -->
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex justify-content-between align-items-center gap-2">
                    <button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#addEmployeeForm"
                        aria-expanded="false" aria-controls="addEmployeeForm">
                        + Add Employee
                    </button>
                    <div v-show="employee.successMessage" class="alert alert-success alert-dismissible fade show"
                        role="alert">
                        {{ employee.successMessage }}
                        <button type="button" class="btn btn-sm btn-close" data-bs-dismiss="alert"
                            aria-label="Close"></button>
                    </div>
                </div>
            </div>

            <!-- Add Employee Form (Collapsible) -->
            <div class="collapse mb-4" id="addEmployeeForm">
                <div class="card card-body">
                    <h5 class="mb-3">Add New Employee</h5>
                    <form @submit.prevent="employee.addEmployee">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <input v-model="employee.addEmployeeData.name" type="text" class="form-control"
                                    placeholder="Full Name">
                                <small v-if="employee.errors.name" class="text-danger mt-1">{{ employee.errors.name[0]
                                }}</small>
                            </div>
                            <div class="col-md-6">
                                <input v-model="employee.addEmployeeData.email" type="email" class="form-control"
                                    placeholder="Email">
                                <small v-if="employee.errors.email" class="text-danger mt-1">{{ employee.errors.email[0]
                                }}</small>
                            </div>
                            <div class="col-md-6">
                                <input v-model="employee.addEmployeeData.position" type="text" class="form-control"
                                    placeholder="Position">
                                <small v-if="employee.errors.position" class="text-danger mt-1">{{
                                    employee.errors.position[0]
                                }}</small>
                            </div>
                            <div class="col-md-6">
                                <input v-model="employee.addEmployeeData.salary" type="number" class="form-control"
                                    placeholder="Salary">
                                <small v-if="employee.errors.salary" class="text-danger mt-1">{{
                                    employee.errors.salary[0]
                                }}</small>
                            </div>
                        </div>
                        <div class="mt-3 d-flex gap-2">
                            <button type="submit" class="btn btn-success">Save</button>
                            <button type="reset" @onclick="employee.resetForm" class="btn btn-secondary">Reset</button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Employee Table -->
            <div class="card">
                <div class="card-header bg-primary text-white">
                    <h5 class="mb-0">Employee List</h5>
                </div>
                <div class="card-body">
                    <table class="table table-striped table-hover">
                        <thead class="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Position</th>
                                <th>Salary</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>

                            <tr v-for="(emp, id) in employee.employeeData" :key="id">
                                <td>{{ emp.id }}</td>
                                <td>{{ emp.name }}</td>
                                <td>{{ emp.email }}</td>
                                <td>{{ emp.position }}</td>
                                <td>{{ emp.salary }} Ks</td>
                                <td class="d-flex gap-1">
                                    <button class="btn btn-sm btn-secondary" data-bs-toggle="modal"
                                        data-bs-target="#editEmployeeModal" @click="employee.goToEdit(emp.id)"><i
                                            class=" fa-solid fa-pen-to-square"></i></button>
                                    <button class="btn btn-sm btn-danger" @click="employee.removeEmployee(emp.id)"><i
                                            class="fa-solid fa-trash"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <!-- Edit Employee Modal -->
        <!-- <div class="modal fade" id="editEmployeeModal" tabindex="-1" aria-labelledby="editEmployeeLabel"
            aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="editEmployeeLabel">Edit Employee</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body">
                        <form>
                            <div class="mb-3">
                                <label class="form-label">Name</label>
                                <input type="text" class="form-control" v-model="employee.editEmployeeData.name" />
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-control" v-model="employee.editEmployeeData.email" />
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Position</label>
                                <input type="text" class="form-control" v-model="employee.editEmployeeData.position" />
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Salary</label>
                                <input type="number" class="form-control" v-model="employee.editEmployeeData.salary" />
                            </div>

                            <button type="submit" class="btn btn-primary w-100">Save Changes</button>
                        </form>
                    </div>
                </div>
            </div>
        </div> -->

    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from '../store/auth' // this matches your file path
import { userEmployeeStore } from '../store/employee';

const auth = useAuthStore();
const employee = userEmployeeStore();

onMounted(() => {
    if (auth.isLoggined == false) {
        auth.getUser();
        employee.getEmployeeData();
        // console.log(employee.successMessage)
    }
})
</script>

<style lang="stylus" scoped>

</style>
