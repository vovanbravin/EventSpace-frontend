<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { AlertCircleIcon } from '@lucide/vue'
import {
    Alert,
    AlertTitle,
} from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ref } from 'vue'

import { authApi, type LoginRequest, type RegisterRequest } from '@/api/auth'
import router from "@/router/index"

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)
const firstname = ref('')
const lastname = ref('')
const confirmPassword = ref('')




async function handleRegister() {

    if (!email.value || !password.value) {
        errorMessage.value = 'Please fill in all fields'
        return
    }

    if (!firstname.value || !lastname.value) {
        errorMessage.value = 'Please fill in all fields'
        return
    }

    if (!email.value.includes('@')) {
        errorMessage.value = 'Please enter a valid email address'
        return
    }


    if (password.value.length < 6) {
        errorMessage.value = 'Password must be at least 6 characters'
        return
    }

    if (password.value !== confirmPassword.value) {
        errorMessage.value = 'Passwords do not match'
        return
    }

    isLoading.value = true
    errorMessage.value = ''

    try {
        const registerData: RegisterRequest = {
            firstname: firstname.value,
            lastname: lastname.value,
            email: email.value,
            password: password.value
        }

        const response = await authApi.register(registerData)


        localStorage.setItem('access_token', response.access_token)


        router.push('/')
    }
    catch (err: any) {
        console.error('Register error:', err)

        if (err.response?.data?.message) {
            errorMessage.value = err.response.data.message
        }
        else if (err.response?.data?.error) {
            errorMessage.value = err.response.data.error
        }
        else if (err.message) {
            errorMessage.value = err.message
        }
        else {
            errorMessage.value = 'Login failed. Please try again.'
        }
    } finally {
        isLoading.value = false
    }
}

function goToLogin() {
    router.push('/login')
}


</script>

<template>
    <div class="auth-container bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
        <Card class="w-full max-w-sm">
            <CardHeader>
                <CardTitle class="register-text">Register</CardTitle>
            </CardHeader>
            <CardContent>
                <form>
                    <div class="grid w-full items-center gap-4">
                        <div class="flex flex-col space-y-1.5">
                            <Label for="firsname">First name</Label>
                            <Input v-model="firstname" id="firstname" type="text" :disabled="isLoading" />
                        </div>
                        <div class="flex flex-col space-y-1.5">
                            <Label for="lastname">Last name</Label>
                            <Input v-model="lastname" id="lastname" type="text" :disabled="isLoading" />
                        </div>
                        <div class="flex flex-col space-y-1.5">
                            <Label for="email">Email</Label>
                            <Input v-model="email" id="email" type="email" placeholder="m@example.com"
                                :disabled="isLoading" />
                        </div>
                        <div class="flex flex-col space-y-1.5">
                            <div class="flex items-center">
                                <Label for="password">Password</Label>
                            </div>
                            <Input v-model="password" id="password" type="password" :disabled="isLoading" />
                        </div>
                        <div class="flex flex-col space-y-1.5">
                            <div class="flex items-center">
                                <Label for="confirm password">Confirm password</Label>
                            </div>
                            <Input v-model="confirmPassword" id="confirmPassword" type="password"
                                :disabled="isLoading" />
                        </div>
                    </div>

                </form>

                <Alert v-if="errorMessage" class="error-message" variant="destructive">
                    <AlertCircleIcon />
                    <AlertDescription>{{ errorMessage }}</AlertDescription>
                </Alert>
            </CardContent>
            <CardFooter class="flex flex-col gap-2">
                <Button class="w-full" @click.prevent="handleRegister" :disabled="isLoading">
                    {{  isLoading? 'Registering...': 'Register'}}
                </Button>
            </CardFooter>
            <div class="register-link pb-6">
                <p class="text-sm text-muted-foreground text-center">
                    Already have account? 
                    <a href="#" class="text-primary underline hover:text-primary/80" @click.prevent="goToLogin">
                        Login
                    </a>
                </p>
            </div>
        </Card>
    </div>
</template>


<style scoped>
.auth-container {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
}

.register-text {
    text-align: center;
}

.register-link {
    text-align: center;
}

.error-message {
    margin-top: 15px;
}
</style>