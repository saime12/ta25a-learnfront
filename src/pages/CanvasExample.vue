<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const canvas = ref(null);
const stylesCanvas = ref(null);
const textCanvas = ref(null)
const imageCanvas = ref(null)
const transformCanvas = ref(null)
const compositeCanvas = ref(null)
const animationCanvas = ref(null)
const ballCanvas = ref(null)
const pixelCanvas = ref(null)
let animationId = null
let ballAnimationId = null

onMounted(() => {
    const ctx = canvas.value.getContext('2d');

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

    const stylesCtx = stylesCanvas.value.getContext('2d');

    stylesCtx.fillStyle = 'blue'
    stylesCtx.fillRect(50, 50, 150, 150)
    stylesCtx.fillStyle = 'red'
    stylesCtx.globalAlpha = 0.5
    stylesCtx.fillRect(100, 100, 150, 150)

    const gradient = stylesCtx.createLinearGradient(50, 300, 350, 300);

    gradient.addColorStop(0, 'black')
    gradient.addColorStop(1, 'white')

    stylesCtx.globalAlpha = 1
    stylesCtx.fillStyle = gradient
    stylesCtx.fillRect(50, 300, 300, 100)

    const textCtx = textCanvas.value.getContext('2d');

    textCtx.fillStyle = 'blue'
    textCtx.font = '40px Arial'
    textCtx.fillText("hello canvas", 50, 100)
    textCtx.strokeStyle = 'red'
    textCtx.lineWidth = 2
    textCtx.strokeText("Canvas Api", 50, 160)

    const imgCtx = imageCanvas.value.getContext('2d');
    const image = new Image();

    const pixelCtx = pixelCanvas.value.getContext('2d')
    
    image.onload = () => {
        imgCtx.drawImage(image, 50, 50, 300, 200)

        imgCtx.drawImage(image, 0, 0, 100, 100, 400, 50, 150, 150)

        pixelCtx.drawImage(image, 0, 0, 600, 400)

        const imageData = pixelCtx.getImageData(0, 0, 600, 400)
        const data = imageData.data
        
        for (let i = 0; i < data.length; i += 4) {
            const gray = (data[i] + data[i + 1] + data[i + 2]) / 3
        
            data[i] = gray
            data[i + 1] = gray
            data[i + 2] = gray
        }

        pixelCtx.putImageData(imageData, 0, 0)
    };

    image.src = '/example.jpg'

    const transformCtx = transformCanvas.value.getContext('2d')

    transformCtx.fillStyle = 'orange'
    transformCtx.fillRect(50, 50, 100, 100)
    transformCtx.fillStyle = 'purple'

    transformCtx.save()
    transformCtx.translate(250, 100)
    transformCtx.rotate(45 * Math.PI / 180)
    transformCtx.fillRect(0, 0, 100, 100)
    transformCtx.restore()

    transformCtx.save()
    transformCtx.translate(50, 350)
    transformCtx.scale(2, 2)
    transformCtx.fillRect(0, 0, 50, 50)
    transformCtx.restore()

    const compositeCtx = compositeCanvas.value.getContext('2d')

    compositeCtx.globalCompositeOperation = 'xor'

    compositeCtx.fillStyle = 'blue'
    compositeCtx.beginPath()
    compositeCtx.arc(150, 150, 70, 0, 2 * Math.PI)
    compositeCtx.fill()

    compositeCtx.fillStyle = 'red'
    compositeCtx.beginPath()
    compositeCtx.arc(220, 150, 70, 0, 2 * Math.PI)
    compositeCtx.fill()

    compositeCtx.globalCompositeOperation = 'source-over'

    compositeCtx.save()
    compositeCtx.beginPath()
    compositeCtx.fillStyle = 'yellow'
    compositeCtx.arc(450, 150, 70, 0, 2 *Math.PI)
    compositeCtx.clip()
    compositeCtx.fillRect(350, 50, 200, 200)
    compositeCtx.restore()

    const animationCtx = animationCanvas.value.getContext('2d')
    let x = 0

    function animate() {
        animationCtx.clearRect(0, 0, 600, 200)

        animationCtx.fillStyle = 'blue'
        animationCtx.fillRect(x, 75, 50, 50)

        x = x + 2

        if(x >= 550) {
            x = 0
        }

        animationId = requestAnimationFrame(animate)
    }

    animate()

    const ballCtx = ballCanvas.value.getContext('2d')
    let ballX = 100
    let ballY = 100
    let vx = 3
    let vy = 2
    const gravity = 0.1

    function animateBall() {
        ballCtx.clearRect(0, 0, 600, 400)

        ballCtx.save()
        ballCtx.beginPath()
        ballCtx.fillStyle = 'green'
        ballCtx.arc(ballX, ballY, 25, 0, 2 *Math.PI)
        ballCtx.fill()
        ballCtx.restore()

        ballX += vx
        ballY += vy

        vy = vy + gravity

        if (ballX <= 25 || ballX >= 575) {
            vx = -vx
        }

        if (ballY >= 375) {
            ballY = 375
            vy = -10
        }
        
        if (ballY <= 25) {
            ballY = 25
            vy = Math.abs(vy)
        }

        ballAnimationId = requestAnimationFrame(animateBall)
    }

    animateBall()
});

onUnmounted(() => {
    cancelAnimationFrame(animationId)
    cancelAnimationFrame(ballAnimationId)
})
</script>

<template>
    <h1 class="title">Canvas API Tutorial</h1>
    <h2 class="title is-4">Drawing shapes</h2>
    <canvas width="600" height="400" ref="canvas"></canvas>
    <h2 class="title is-4">Applying styles and colors</h2>
    <canvas width="400" height="600" ref="stylesCanvas"></canvas>
    <h2 class="title is-4">Drawing text</h2>
    <canvas width="600" height="200" ref="textCanvas"></canvas>
    <h2 class="title is-4">Using images</h2>
    <canvas width="600" height="400" ref="imageCanvas"></canvas>
    <h2 class="title is-4">Transformations</h2>
    <canvas width="400" height="600" ref="transformCanvas"></canvas>
    <h2 class="title is-4">Compositing and clipping</h2>
    <canvas width="600" height="400" ref="compositeCanvas"></canvas>
    <h2 class="title is-4">Basic animations</h2>
    <canvas width="600" height="200" ref="animationCanvas"></canvas>
    <h2 class="title is-4">Advanced animations</h2>
    <canvas width="600" height="400" ref="ballCanvas"></canvas>
    <h2 class="title is-4">Pixel manipulation</h2>
    <canvas width="600" height="400" ref="pixelCanvas"></canvas>
</template>