
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

    let salutatio = 'Buenas noches'

    let colorFondo !: p5.Color 

    let mane!: p5.Color
    let vespere!: p5.Color
    let noctem!: p5.Color

    let locV = 100 

  p.setup = () => {
    p.createCanvas(800, 600)
    p.textSize (52)
    p.textFont ('Courier New')

    colorFondo = p.color(25,30,80)

    mane = p.color(100,185,240)
    vespere= p.color(230,150,90)
    noctem=p.color(25,30,60)
  }

  p.draw = () => {
    p.background(colorFondo)

    locV +=2.5

    if (locV > 600) locV=-100
    

        if(p.mouseX > 70 && p.mouseX < 170 && p.mouseY > 100 && p.mouseY < locV+100 ){

            salutatio= "Buenos dias JARVIS"
            colorFondo= p.lerpColor(colorFondo, mane, 0.06)

            } else if (p.mouseX > 520 && p.mouseX < 620 && p.mouseY > 250 && p.mouseY < 350 ) {
             salutatio= "Buenas tardes JARVIS"
             colorFondo= p.lerpColor(colorFondo, vespere, 0.06)
                
            } else {
             salutatio= "Buenas noches JARVIS"
             colorFondo= p.lerpColor(colorFondo, noctem, 0.06)

            }

    p.noStroke()
    p.fill(220, 230,255)
    p.rect(70, locV, 100, 100)

    p.fill(255,220,60)
    p.rect(520,250,100,100)


    p.fill(255)
    p.text(salutatio, 60, 400,)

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