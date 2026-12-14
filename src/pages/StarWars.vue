<script setup>
import axios from 'axios';
import { ref, onMounted } from 'vue';
import StarWarsCard from '../components/StarWarsCard.vue';

const page = ref(1);
const characters = ref([]);
const error = ref('');
const totalPages = ref(1);
const loading = ref(false);

async function loadCharacters() {
    try {
        loading.value = true
        const res = await axios.get(`https://www.swapi.tech/api/people?page=${page.value}&limit=10`)
        characters.value = res.data.results
        totalPages.value = res.data.total_pages
        error.value = ""
    }
    catch(err) {
        error.value = err.message
    }
    finally {
        loading.value = false
    }
}

async function nextPage() {
    page.value++
    await loadCharacters()
}

async function previousPage() {
    page.value--
    await loadCharacters()
}

onMounted(function () {
    loadCharacters()
})
</script>

<template>
    <div v-if="error" class="notification is-danger">
        {{ error }}
    </div>
    <div v-if="loading" class="notification is-info">
        "„Loading characters...“" 
    </div>
    <div class="is-flex is-justify-content-center is-align-items-center is-gap-4 mb-5">
        <button class="button is-primary" :disabled="page === 1 || loading" @click="previousPage">
            Previous
        </button>
        <h1 class="has-text-weight-bold">Page {{page}}/{{totalPages}}</h1>
        <button class="button is-primary" :disabled="page === totalPages || loading" @click="nextPage">
            Next
        </button>
    </div>
    <div class="columns is-multiline">
    <div class="column is-one-quarter"
        v-for="character in characters"
        :key="character.uid"
    >
        <StarWarsCard :character="character" />
    </div>
</div>
</template>