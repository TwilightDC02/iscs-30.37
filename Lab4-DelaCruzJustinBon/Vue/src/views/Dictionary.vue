<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import axios from 'axios'

// Prepare the variables to hold the data later on
const word = ref('default')
const results = ref(null)
const error = ref(null)
const meanings = ref([])

// Function to handle the search after clicking the search button
async function handleSearch(){
  // Initially set to null/empty to clear previous results
  results.value = null
  error.value = null
  meanings.value = []

  // API call with try catch for error handling
  try {
    const response = await axios.get('https://api.dictionaryapi.dev/api/v2/entries/en/' + word.value)
    results.value = response.data[0]

    // Map meanings to include boolean handlers for displaying synonyms and antonyms
    meanings.value = results.value.meanings.map(meaning => {
      return {
        partOfSpeech: meaning.partOfSpeech,
        definitions: meaning.definitions,
        synonyms: meaning.synonyms,
        antonyms: meaning.antonyms,
        showSynonyms: true,
        showAntonyms: false
      }
    })
  } catch (err) {
    console.error(err);
    error.value = "Word does not exist"
  }
}

onMounted(() => {
  console.log('teeeesting!');
  handleSearch()
})

</script>

<template>
  <header class="flex flex-row align-center p-4 border-b">
    <h1 class="text-5xl">Bon's Dictionary</h1>
  </header>
  <main class="p-8">
    <div>
      <RouterLink to="/posts" class="text-blue-600 hover:underline block"> Check the forum page! </RouterLink>
      <input class="m-2 w-80 h-10 pl-2 border" type="text" placeholder="Search for a word..." v-model="word"/>
      <button type="button" class="m-2 w-20 h-10 bg-blue-500 text-white rounded" @click="handleSearch">Search</button>
    </div>
    <div v-if="error" class="text-red-500 pl-2">
      <p>{{ error }}</p>
    </div>
    <div v-if="results" class="mt-4">
      <p class="text-3xl font-bold pl-2">{{ results.word }}</p>
      <!-- For loop to go through each "meaning" in the array since all of the relevant details are in each meaning object -->
      <div v-for="meaning in meanings" class="mb-4 p-2">
        <h3 class="font-bold text-gray-500">{{ meaning.partOfSpeech }}</h3>
        <ul class="list-disc list-inside">
          <!-- Lists down definitions -->
          <li v-for="definition in meaning.definitions">
            {{ definition.definition }}
          </li>
        </ul>
        <button type="button" class="mt-2 bg-teal-500 text-white rounded px-2 py-1 mr-2 disabled:bg-teal-200" @click="meaning.showSynonyms = true" :disabled="meaning.showSynonyms">Synonyms</button>
        <button type="button" class="mt-2 bg-teal-500 text-white rounded px-2 py-1 disabled:bg-teal-200" @click="meaning.showAntonyms = true" :disabled="meaning.showAntonyms">Antonyms</button>
        <!-- Conditionals make it only display depending on the button click and what displays depends if synonyms/antonyms actually contain something -->
        <div class="flex flex-row text-sm text-gray-400" v-if="meaning.showSynonyms">
          <p>Synonyms:</p>
          <p class="ml-2" v-if="meaning.synonyms.length == 0">No synonym available</p>
          <ul class="flex flex-wrap ml-2">
            <li v-for="(synonym, index) in meaning.synonyms">
              {{ synonym }}
              <span v-if="index < meaning.synonyms.length - 1">,</span>
            </li>
          </ul>
        </div>
        <div class="flex flex-row text-sm text-gray-400" v-if="meaning.showAntonyms">
          <p>Antonyms:</p>
          <p class="ml-2" v-if="meaning.antonyms.length == 0">No antonym available</p>
          <ul class="flex flex-wrap ml-2">
            <li v-for="(antonym, index) in meaning.antonyms">
              {{ antonym }}<span v-if="index < meaning.antonyms.length - 1">,</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </main>
</template>