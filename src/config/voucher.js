export function voucherMessage(courseId) {
 const course={'manicure-pedicure':'Manicure/Pedicure','nail-designer':'Alongamento Completo 26 em 1','alongamento-f1':'Alongamento F1','esmaltacao-gel':'Esmaltação em Gel'}[courseId];
 return 'Vim pelo site da Academia da Manicure e quero validar os dois vouchers: R$ 100 de desconto '+(course?'no curso de '+course:'no curso')+' e R$ 100 de desconto na agenda para manicures. Gostaria de saber como faço a matrícula.';
}
