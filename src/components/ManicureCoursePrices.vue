<script setup>
import {whatsappContactUrl} from '../config/whatsapp';
import CourseVoucher from './CourseVoucher.vue';
</script>
<template>
<section id="valores-manicure" class="course-prices" aria-labelledby="manicure-prices-title">
<p class="eyebrow">MANICURE E PEDICURE PROFISSIONALIZANTE</p>
<h2 id="manicure-prices-title">Valores e formas de pagamento do curso de Manicure e Pedicure</h2>
<a href="/media/tabela-valores-manicure.webp" target="_blank" rel="noopener noreferrer" aria-label="Abrir a imagem original da tabela de valores de manicure"><img class="course-reference-image manicure-price-image" src="/media/tabela-valores-manicure.webp" alt="Tabela de valores Manicure: Pix ou dinheiro R$ 790,00, matrícula R$ 150,00, parcelamento no cartão de 5x a 12x" width="1080" height="1358" loading="lazy"></a>
<section class="manicure-payment-guide" aria-labelledby="manicure-guide-title">
<h3 id="manicure-guide-title">COMO FUNCIONA A TABELA DE VALORES</h3>
<p>Veja como funciona a tabela do nosso Curso de Manicure:</p>
<div class="payment-column-guide">
<article><span class="payment-option-badge">1ª</span><div><h4>COLUNA: PARC.</h4><p>Mostra o número de parcelas que você pode escolher: <strong>de 5x até 12x</strong>.</p></div></article>
<article class="monthly-column"><span class="payment-option-badge">2ª</span><div><h4>COLUNA EM VERMELHO</h4><p>É o <strong>valor exato que você vai pagar por mês</strong> em cada parcela.</p></div></article>
<article><span class="payment-option-badge">3ª</span><div><h4>COLUNA: VALOR TOTAL</h4><p>É o <strong>valor final do curso</strong>, somando todas as parcelas.</p></div></article>
</div></section>
<section class="manicure-payment-guide" aria-labelledby="manicure-options-title">
<h3 id="manicure-options-title">COMO ESCOLHER A MELHOR OPÇÃO PARA VOCÊ</h3>
<p>Você pode parcelar o curso <strong>de 5 até 12 vezes no cartão</strong>.</p>
<div class="payment-options">
<article class="payment-option manicure-installment"><span class="payment-option-badge">12x</span><div><h4>VALOR MENSAL MAIS BAIXINHO</h4><p><strong class="payment-featured-value">R$ 92,59 por mês</strong></p><p>A parcela fica menor, porém o desconto sobre o valor total é menor.</p></div></article>
<article class="payment-option manicure-installment"><span class="payment-option-badge">5x</span><div><h4>MAIOR DESCONTO NO VALOR FINAL</h4><p><strong class="payment-featured-value">R$ 188,20 por mês</strong></p><p>A parcela fica maior, mas você garante um desconto bem maior no valor final.</p></div></article>
</div></section>
<section class="manicure-payment-guide manicure-cash-highlight" aria-labelledby="manicure-cash-title">
<p class="eyebrow">PIX OU DINHEIRO</p><h3 id="manicure-cash-title">QUER O DESCONTO MÁXIMO?</h3>
<p>Pagando à vista, o curso sai por</p><p class="manicure-cash-price">R$ 790,00</p>
<div class="manicure-savings"><strong>ECONOMIZE R$ 321,11</strong><span>QUASE 29% DE DESCONTO</span></div>
<p>Em comparação ao valor total parcelado em 12x de <strong>R$ 1.111,11</strong>.</p>
</section>
<div class="manicure-payment-question"><h3>Qual dessas opções fica melhor para você começar?</h3><a :href="whatsappContactUrl" class="primary enrollment-button" target="_blank" rel="noopener noreferrer"><i class="mdi mdi-whatsapp" aria-hidden="true"/><span>Fale com o atendimento</span></a></div>
<p class="course-payment-note"><strong>O parcelamento é através de Cartão de Crédito.</strong> <strong class="boleto-highlight">Para parcelamento no Boleto Bancário, consultar o atendimento.</strong></p>
<section class="payment-reservation"><h3>GARANTA SUA VAGA</h3><p>A matrícula é de <strong class="reservation-price">R$ 150,00</strong> em qualquer forma de pagamento.</p><p>Reserve seu lugar agora e pague o restante do curso até <strong>15 dias antes do início das aulas</strong>.</p><p><strong>Turmas reduzidas de 6 a 8 alunas</strong>, com acompanhamento próximo.</p></section>
<CourseVoucher course-id="manicure-pedicure"/>
</section>
</template>
