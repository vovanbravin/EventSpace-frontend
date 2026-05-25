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
import { authApi, type LoginRequest } from '@/api/auth'
import router from "@/router/index"

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)




async function handleLogin() {

    if (!email.value || !password.value) {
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

    isLoading.value = true
    errorMessage.value = ''

    try {
        const loginData: LoginRequest = {
            email: email.value,
            password: password.value
        }

        const response = await authApi.login(loginData)


        localStorage.setItem('access_token', response.access_token)


        router.push('/')
    }
    catch (err: any) {
        console.error('Login error:', err)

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

function goToRegister() {
    router.push('/register')
}


</script>

<template>
    <div class="auth-container bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
        <Card class="w-full max-w-sm">
            <CardHeader>
                <CardTitle class="login-text">Login to your account</CardTitle>
            </CardHeader>
            <CardContent>
                <form>
                    <div class="grid w-full items-center gap-4">
                        <div class="flex flex-col space-y-1.5">
                            <Label for="email">Email</Label>
                            <Input v-model="email" id="email" type="email" placeholder="m@example.com"
                                :disabled="isLoading" />
                        </div>
                        <div class="flex flex-col space-y-1.5">
                            <div class="flex items-center">
                                <Label for="password">Password</Label>
                                <a href="#" class="ml-auto inline-block text-sm underline">
                                    Forgot your password?
                                </a>
                            </div>
                            <Input v-model="password" id="password" type="password" :disabled="isLoading" />
                        </div>
                    </div>

                </form>

                <Alert v-if="errorMessage" class="error-message" variant="destructive">
                    <AlertCircleIcon />
                    <AlertDescription>{{ errorMessage }}</AlertDescription>
                </Alert>
            </CardContent>
            <CardFooter class="flex flex-col gap-2">
                <Button class="w-full" @click="handleLogin" :disabled="isLoading">
                    {{ isLoading? "Login in..." : "Login" }}
                </Button>
                <Button variant="outline" class="w-full">
                    Login with Google
                </Button>
            </CardFooter>
            <div class="register-link pb-6">
                <p class="text-sm text-muted-foreground text-center">
                    Don't have an account?
                    <a href="#" class="text-primary underline hover:text-primary/80" @click.prevent="goToRegister">
                        Register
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

.login-text {
    text-align: center;
}

.register-link {
    text-align: center;
}

.error-message {
    margin-top: 15px;
}
</style>