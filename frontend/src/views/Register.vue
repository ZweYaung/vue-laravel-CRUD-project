<template>
    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-12 col-sm-10 col-md-8 col-lg-6">
                <div class="p-4 rounded shadow">
                    <form @submit.prevent="auth.register">
                        <h3 class="text-center mb-4">Register</h3>

                        <div class="mb-3">
                            <label for="name" class="form-label">Name</label>
                            <input type="text" v-model="auth.registerData.name" class="form-control border-secondary"
                                id="name" placeholder="Enter your name">
                            <small v-if="auth.errors.name" class="text-danger mt-1">{{ auth.errors.name[0] }}</small>
                        </div>

                        <div class="mb-3">
                            <label for="email" class="form-label">Email</label>
                            <input type="email" v-model="auth.registerData.email" class="form-control border-secondary"
                                id="email" placeholder="Enter your email">
                            <small v-if="auth.errors.email" class="text-danger mt-1">{{ auth.errors.email[0] }}</small>
                        </div>

                        <div class="mb-3">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" v-model="auth.registerData.password"
                                class="form-control border-secondary" id="password" placeholder="Enter password">
                            <small v-if="auth.errors.password" class="text-danger mt-1">{{ auth.errors.password[0]
                            }}</small>
                        </div>

                        <div class="mb-3">
                            <label for="confirmPassword" class="form-label">Confirm Password</label>
                            <input type="password" v-model="auth.registerData.password_confirmation"
                                class="form-control border-secondary" id="confirmPassword"
                                placeholder="Confirm password">
                            <small v-if="auth.errors.password_confirmation" class="text-danger mt-1">{{
                                auth.errors.password_confirmation[0] }}</small>
                        </div>

                        <button type="submit" class="btn btn-primary w-100">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    </div>


</template>

<script setup lang="ts">
import { useAuthStore } from '../store/auth' // this matches your file path

const auth = useAuthStore()
</script>


<style lang="stylus" scoped>

</style>
