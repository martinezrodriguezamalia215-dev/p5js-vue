<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useP5 } from '../composables/useP5';
import p5 from "p5"


 
const incrementum = ref<number>(6)

const {continens} = useP5((p: p5) => {

    let positionX: number
    let preIncrementum = 6

   p.setup = () => {
      p.createCanvas(800,600)
      positionX =400
      
   }


   p.draw = () => {
      p.background(255) 
      p.fill(200, 100 , 0)
      p.noStroke()
      p.circle(positionX,300,150)
      positionX += incrementum.value

      if (positionX > 850 + 75) positionX = -75
         
      
   }

   p.mousePressed = () => {
      if (p.mouseX<0 || p.mouseX > 800 || p.mouseY > 600 || p.mouseY<0) return
      incrementum.value = incrementum.value === 0 ? 6 : 0
   
      if (incrementum.value ===0) {
         incrementum.value = preIncrementum
         
      } else {
         preIncrementum = incrementum.value
         incrementum.value = 0

      }
   } 
   
})
onMounted(() => {
   console.log(continens.value?.clientWidth)
      if (continens.value) {
         continens.value.style.boxShadow = '4px 4px 10px rgba(0, 0, 0, 15)'
      }
      
   })

</script>


<template>
  <div class="flex justify-center mt-6">
  <div ref="continens" class="w-fit "></div>
  </div>
  
  <div class="flex justify-center mt-10 items-center gap-4">
   <label class=" text-lg">Velocidad: {{ incrementum }}</label>
   <input type="range" min="0" max="20" v-model.number="incrementum" class="w-72 h-3" >
  </div>

</template>



<style scoped>

</style>