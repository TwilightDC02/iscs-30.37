<script setup>
import { ref } from 'vue'

const formInfo = ref({
  email: '',
  firstName: '',
  lastName: '',
  phoneNumber: ''
})

function handleSubmit(event) {
  event.preventDefault()
  console.log(formInfo.value)
}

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
  <form class="flex flex-col items-center gap-2">
    <input class="m-2 w-80 h-10 pl-2 border" type="email" v-model="formInfo.email" placeholder="example@example.com" />
    <input class="m-2 w-80 h-10 pl-2 border" type="text" v-model="formInfo.firstName" placeholder="John" />
    <input class="m-2 w-80 h-10 pl-2 border" type="text" v-model="formInfo.lastName" placeholder="Doe" />
    <input class="m-2 w-80 h-10 pl-2 border" type="number" v-model="formInfo.phoneNumber" placeholder="09XXXXXXXXX" />
    <div class="flex flex-row gap-2">
      <button class="w-30 h-10 rounded-sm border" type="submit" @click="handleSubmit">Submit</button>
      <button class="w-30 h-10 rounded-sm border" type="reset" @click="handleReset">Reset</button>
    </div>
  </form>
</template>