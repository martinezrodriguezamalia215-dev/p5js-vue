
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted, ref } from 'vue';

 


const { continens } = useP5((p: p5) => {

    const verba = ['Tony', 'Loki', 'Arte', 'Misterio', 'Sukuna', '  Nightwing', 'Big Boss']

    let verbum= 0


   
    let positionX: number
    let locationH= 


  p.setup = () => {
    p.createCanvas(800, 600)
     positionX =400
  }

  p.draw = () => {
    p.background(255)
    p.background(255) 
    p.textSize(100)
    p.noStroke()
    p.translate(locationH, 250)
    

    if (positionX > 850 + 75) positionX = -75

  
    
    
   
    p.translate(200, 390)
    
    p.text(verba[verbum % verba.length],0,0)
   

  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

  }

});

onMounted(() => {
  if (continens.value) {
    continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
  }
})

</script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continens"></div>
  </div>

</template>


<style scoped>

</style>