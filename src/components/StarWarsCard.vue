<script setup>
defineProps({
    character: Object
});
</script>

<template>
    <div class="card">
        <div class="card-content">
            <h2 class="title is-4">{{ character.name }}</h2>
        </div>
    </div>
</template>