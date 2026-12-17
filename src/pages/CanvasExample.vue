<script setup>
import { ref, onMounted } from 'vue';

const canvas = ref(null);

onMounted(() => {
    const ctx = canvas.value.getContext('2d')

    ctx.fillStyle = 'green'
    ctx.fillRect(100, 100, 200, 100)

    ctx.fillStyle = 'blue'
    ctx.beginPath()
    ctx.moveTo(450, 50)
    ctx.lineTo(350, 200)
    ctx.lineTo(550, 200)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = 'red'
    ctx.beginPath()
    ctx.arc(150, 300, 50, 0, 2 * Math.PI)
    ctx.fill()
})
</script>

<template>
    <h1 class="title">Canvas API Tutorial</h1>
    <canvas width="600" height="400" ref="canvas"></canvas>
</template>