<script setup>
import { ref } from 'vue'

// Makes formInfo a reactive(dynamic) object
const formInfo = ref({
  email: '',
  firstName: '',
  lastName: '',
  phoneNumber: ''
})

// Handles form submission
function handleSubmit(event) {
  event.preventDefault()
  console.log({...formInfo.value}) // Creating shallow copy removes the annoying "Proxy Object" when logging
}

// Resets form fields
function handleReset() {
  formInfo.value = {
    email: '',
    firstName: '',
    lastName: '',
    phoneNumber: ''
  }
}
</script>

<template>
  <form @submit="handleSubmit" class="flex flex-col items-center gap-2">
    <input class="m-2 w-80 h-10 pl-2 border" type="email" v-model="formInfo.email" placeholder="example@example.com" />
    <input class="m-2 w-80 h-10 pl-2 border" type="text" v-model="formInfo.firstName" placeholder="John" />
    <input class="m-2 w-80 h-10 pl-2 border" type="text" v-model="formInfo.lastName" placeholder="Doe" />
    <input class="m-2 w-80 h-10 pl-2 border" type="tel" v-model="formInfo.phoneNumber" pattern="[0-9]{4}-[0-9]{3}-[0-9]{4}" placeholder="09XX-XXXX-XXX" />
    <div class="flex flex-row gap-2">
      <button class="w-30 h-10 rounded-sm border" type="submit">Submit</button>
      <button class="w-30 h-10 rounded-sm border" type="reset" @click="handleReset">Reset</button>
    </div>
    <p>Email: {{ formInfo.email }}</p>
    <p>First Name: {{ formInfo.firstName }}</p>
    <p>Last Name: {{ formInfo.lastName }}</p>
    <p>Phone Number: {{ formInfo.phoneNumber }}</p>
  </form>
</template>