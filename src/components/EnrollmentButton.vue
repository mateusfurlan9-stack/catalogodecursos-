<script setup>
import {computed} from 'vue';
import {whatsappContactUrl} from '../config/whatsapp';
const props=defineProps({course:{type:String,default:''},newClasses:Boolean});
const url=computed(()=>whatsappContactUrl);
</script>
<template><div class="enrollment-callout"><a class="primary enrollment-button" :href="url" target="_blank" rel="noopener noreferrer"><i class="mdi mdi-whatsapp" aria-hidden="true"/><span>{{newClasses?'Clique aqui para ter informações sobre as novas turmas':'Faça sua matrícula'}}</span><i class="mdi mdi-arrow-top-right" aria-hidden="true"/></a></div></template>
