<template>
    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-12 col-sm-10 col-md-8 col-lg-6">
                <div class="p-4 rounded shadow">
                    <form @submit.prevent="auth.login">
                        <h3 class="text-center mb-4">Login</h3>

                        <div class="mb-3">
                            <label for="email" class="form-label">Email</label>
                            <input type="email" v-model="auth.loginData.email" class="form-control border-secondary"
                                id="email" placeholder="Enter your email" />
                            <small v-if="auth.errors.email" class="text-danger mt-1">
                                {{ auth.errors.email[0] }}
                            </small>
                        </div>

                        <div class="mb-3">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" v-model="auth.loginData.password"
                                class="form-control border-secondary" id="password" placeholder="Enter password" />
                            <small v-if="auth.errors.password" class="text-danger mt-1">
                                {{ auth.errors.password[0] }}
                            </small>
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

<style scoped lang="stylus">

</style>
