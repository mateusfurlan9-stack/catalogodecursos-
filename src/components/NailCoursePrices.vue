<script setup>
import CourseVoucher from './CourseVoucher.vue';
defineProps({ courseId: { type: String, default: '' } });
</script>
<template><section id="valores-alongamento" class="course-prices" aria-labelledby="prices-title">
<p class="eyebrow">INVESTIMENTO NA SUA FORMAÇÃO</p><h2 id="prices-title">Valores do curso de Alongamento Completo 26 em 1</h2>
<section class="price-explanation payment-highlights" aria-labelledby="payment-highlights-title">
<p class="eyebrow">ESCOLHA COMO PAGAR</p><h3 id="payment-highlights-title" class="marked-heading">Como funcionam os valores e descontos</h3>
<p>A primeira coluna da tabela mostra o número de parcelas no cartão, de 5x a 12x. A coluna do meio destaca o valor de cada parcela.</p>
<div class="payment-options">
<article class="payment-option"><span class="payment-option-badge">12x</span><div><h4>Parcela menor por mês</h4><p>Em até <strong>12 vezes de R$ 103,00</strong>.</p><p>Mais prazo para pagar, com desconto menor.</p></div></article>
<article class="payment-option"><span class="payment-option-badge">5x</span><div><h4>Menos parcelas, mais desconto</h4><p>Em <strong>5 vezes de R$ 224,74</strong>.</p><p>Quanto menos parcelas você escolher, maior será o desconto.</p></div></article>
<article class="payment-option payment-option-cash"><span class="payment-option-badge">PIX</span><div><h4>O maior desconto é à vista</h4><p><strong class="payment-featured-value">R$ 890,00</strong> no Pix ou dinheiro.</p><p>Cerca de <strong>28% de desconto</strong>: economia de <strong>R$ 345,96</strong> em relação ao total parcelado em 12x.</p></div></article>
</div></section>
<div class="course-price-summary"><div><span>Pix ou dinheiro</span><strong>R$ 890,00</strong></div><div><span>Matrícula</span><strong>R$ 150,00</strong></div></div>
<div class="course-price-table-wrap"><table class="course-price-table"><caption>Parcelamento no cartão de crédito</caption><thead><tr><th scope="col">Parcelas</th><th scope="col">Valor da parcela</th><th scope="col">Valor total</th></tr></thead><tbody><tr><th scope="row">5x</th><td>R$ 224,74</td><td>R$ 1.123,72</td></tr><tr><th scope="row">6x</th><td>R$ 189,44</td><td>R$ 1.136,62</td></tr><tr><th scope="row">7x</th><td>R$ 164,26</td><td>R$ 1.149,83</td></tr><tr><th scope="row">8x</th><td>R$ 147,15</td><td>R$ 1.177,17</td></tr><tr><th scope="row">9x</th><td>R$ 132,37</td><td>R$ 1.191,34</td></tr><tr><th scope="row">10x</th><td>R$ 120,59</td><td>R$ 1.205,85</td></tr><tr><th scope="row">11x</th><td>R$ 110,97</td><td>R$ 1.220,72</td></tr><tr><th scope="row">12x</th><td>R$ 103,00</td><td>R$ 1.235,96</td></tr></tbody></table></div>
<p class="course-payment-note"><strong>O parcelamento é através de Cartão de Crédito.</strong> <strong class="boleto-highlight">Para parcelamento no Boleto Bancário, consultar o atendimento.</strong></p>
<section class="payment-reservation"><h3>GARANTA SUA VAGA</h3><p>A matrícula é de <strong class="reservation-price">R$ 150,00</strong> em qualquer forma de pagamento.</p><p>Reserve seu lugar agora e pague o restante do curso até <strong>15 dias antes do início das aulas</strong>.</p><p><strong>Turmas reduzidas de 6 a 8 alunas</strong>, com acompanhamento próximo.</p></section><a href="/media/tabela-valores-alongamento.jpeg" target="_blank" rel="noopener noreferrer" class="text-link">Ver a tabela original de valores ↗</a>
<CourseVoucher :course-id="courseId"/></section></template>