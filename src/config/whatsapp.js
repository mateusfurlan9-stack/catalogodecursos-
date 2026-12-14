import {siteConfig} from './siteConfig';
export const whatsappMessage = 'Olá! Visitei o site da Academia da Manicure, vi as informações do curso de meu interesse e gostaria de saber como faço a minha matrícula.';
export const whatsappContactUrl = 'https://wa.me/' + siteConfig.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(whatsappMessage);
