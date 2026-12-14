<script setup>
defineProps({ courseId: { type: String, default: '' } });
import NailCourseCampaign from './NailCourseCampaign.vue';
import CourseDatesButton from './CourseDatesButton.vue';
import SpecialCoursePrices from './SpecialCoursePrices.vue';
import ManicureCourseProgram from './ManicureCourseProgram.vue';
import NailCoursePrices from './NailCoursePrices.vue';
import ManicureCoursePrices from './ManicureCoursePrices.vue';
</script>
<template>
<article class="payment-information-page nail-course">
<header class="course-heading"><p class="eyebrow">ACADEMIA DA MANICURE</p><h1>Valores e formas de pagamento</h1><p v-if="courseId==='manicure-pedicure'">Curso de Manicure e Pedicure Profissionalizante: confira os brindes da campanha e ganhe os dois descontos ao adquirir o curso: R$ 100 no curso e R$ 100 na agenda para manicures. Veja os vouchers ao final desta página.</p><p v-else-if="courseId==='nail-designer'">Confira a campanha de brindes, as condições de pagamento e ganhe os dois descontos ao adquirir o curso: R$ 100 no curso e R$ 100 na agenda para manicures. Veja os vouchers ao final desta página.</p></header>
<NailCourseCampaign v-if="!['alongamento-f1','esmaltacao-gel'].includes(courseId)" :course-id="courseId"/>
<ManicureCourseProgram v-if="courseId==='manicure-pedicure'"/><CourseDatesButton v-else-if="courseId==='nail-designer'" course="Alongamento Completo 26 em 1"/>
<ManicureCoursePrices v-if="courseId==='manicure-pedicure'"/><SpecialCoursePrices v-else-if="['alongamento-f1','esmaltacao-gel'].includes(courseId)" :kind="courseId==='alongamento-f1'?'f1':'gel'"/><NailCoursePrices v-else :course-id="courseId"/>
</article>
</template>
