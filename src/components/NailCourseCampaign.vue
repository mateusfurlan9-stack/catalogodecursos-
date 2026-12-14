<script setup>
import {computed} from 'vue';
const props=defineProps({ courseId: { type: String, default: '' } });
const manicure=computed(()=>props.courseId==='manicure-pedicure');
</script>
<template><section class="course-campaign" :id="manicure?'brindes-manicure':'brindes-alongamento'" aria-labelledby="campaign-title">
<p class="eyebrow">TURMAS 2027</p><h2 id="campaign-title">Matrícula e brindes por data</h2>
<p>Ao realizar a matrícula no valor de <strong>R$ 150,00</strong> até as datas indicadas na campanha, você garante os brindes correspondentes.</p>
<img v-if="manicure" class="course-reference-image campaign-reference" src="/media/brindes-manicure-2027.webp" alt="Brindes do curso de Manicure 2027: até 29/12, apoio de mão com tapete e curso de 6 horas de Cutícula Combinada; até 09/01, kit de pincel; até 16/01, kit para decoração esponjada" width="768" height="1376" loading="lazy">
<img v-else class="course-reference-image campaign-reference" src="/media/brindes-matricula-2027.jpeg" alt="Campanha de brindes: até 29/12, cabine LED/UV e aula de cutilagem combinada; até 09/01, apoio de mão com tapete; até 16/01, kit de pincel" width="572" height="1024" loading="lazy">
<div v-if="!manicure" class="campaign-gifts"><article><span>Até 29/12</span><h3>1 cabine LED/UV + 1 aula de cutilagem combinada</h3><p>Alicate e broca.</p></article><article><span>Até 09/01</span><h3>Apoio de mão com tapete</h3></article><article><span>Até 16/01</span><h3>Kit de pincel</h3></article></div>
<p class="campaign-notice-highlight">Brindes promocionais conforme a data limite de matrícula. Turmas reduzidas de <strong class="marked-detail">6 a 8 alunas</strong> e vagas limitadas.</p>
</section></template>