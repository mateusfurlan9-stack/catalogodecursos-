<script setup>
import {computed} from 'vue';
import AgendaVoucher from './AgendaVoucher.vue';
import VoucherChoiceNotice from './VoucherChoiceNotice.vue';
import {voucherMessage} from '../config/voucher';
import {siteConfig as c} from '../config/siteConfig';
const props=defineProps({ courseId: { type: String, default: '' } });
const voucherUrl=computed(()=>'https://wa.me/'+c.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(voucherMessage(props.courseId)));
</script>
<template><div class="voucher-choice"><h2>GANHE OS DOIS VOUCHERS DE R$ 100</h2><VoucherChoiceNotice/><aside class="course-voucher"><p class="eyebrow">EXCLUSIVO PARA QUEM VEIO PELO SITE</p><h3>Garanta R$ 100 no curso e R$ 100 na agenda</h3><p>Ao adquirir um curso, valide os dois vouchers com a Academia: <strong>R$ 100 de desconto no curso e R$ 100 de desconto na agenda</strong>.</p><a :href="voucherUrl" target="_blank" rel="noopener noreferrer" class="primary enrollment-button voucher-button"><i class="mdi mdi-whatsapp" aria-hidden="true"/><span>Validar os dois vouchers com a Academia</span><i class="mdi mdi-arrow-top-right" aria-hidden="true"/></a></aside><AgendaVoucher :course-id="courseId" :show-choice-notice="false"/></div></template>
