<script setup>
import ManicureCourseSummary from "./ManicureCourseSummary.vue";
defineProps({showSummary:{type:Boolean,default:true}});
const groups = [{"title": "Quarta-feira · Janeiro", "weekday": 2, "dates": ["27/01/2027", "03/02/2027", "17/02/2027", "24/02/2027", "03/03/2027", "10/03/2027", "17/03/2027", "31/03/2027"]}, {"title": "Quarta-feira · Abril", "weekday": 2, "dates": ["14/04/2027", "28/04/2027", "05/05/2027", "12/05/2027", "19/05/2027", "02/06/2027", "16/06/2027", "23/06/2027"]}, {"title": "Sábado · Janeiro", "weekday": 5, "dates": ["30/01/2027", "20/02/2027", "06/03/2027", "20/03/2027", "10/04/2027", "24/04/2027", "08/05/2027", "22/05/2027"]}, {"title": "Sábado · Junho", "weekday": 5, "dates": ["12/06/2027", "26/06/2027", "17/07/2027", "31/07/2027", "14/08/2027", "04/09/2027", "18/09/2027", "02/10/2027"]}];
</script>
<template>
<ManicureCourseSummary v-if="showSummary"/><section class="course-program manicure-program" id="programacao-manicure-2027" aria-labelledby="manicure-program-title">
<p class="eyebrow">ESCOLHA SUA TURMA · MANICURE E PEDICURE</p>
<h2 id="manicure-program-title" class="marked-heading">Datas e programação das aulas — 2027</h2>

<div class="program-groups"><section v-for="group in groups" :key="group.title" class="program-group"><h3>{{group.title}}</h3><ol><li v-for="(date,index) in group.dates" :key="date"><span :aria-label="'Encontro '+(index+1)">{{index+1}}º</span><time :datetime="date.split('/').reverse().join('-')">{{date.slice(0,5)}}</time></li></ol></section></div>
</section>
</template>
