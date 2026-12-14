export const agendaDemoUrl = 'https://espacodajuh-ashen.vercel.app/';
export const agendaContactNumber = '5511989783492';
export const agendaFeatureGroups = [
  {
    "id": "clientes",
    "title": "Para a cliente agendar e pagar",
    "items": [
      {
        "id": 1,
        "title": "Página personalizada",
        "text": "Sua logo, cores, fotos, serviços, preços e duração dos atendimentos.",
        "number": 1
      },
      {
        "id": 2,
        "title": "Escolha de vários serviços",
        "text": "A cliente pode marcar manicure e pedicure juntos. A agenda soma os valores e os tempos.",
        "number": 2
      },
      {
        "id": 3,
        "title": "Calendário com horários disponíveis",
        "text": "A cliente escolhe o dia e o horário. Períodos ocupados ou bloqueados ficam indisponíveis.",
        "number": 3
      },
      {
        "id": 5,
        "title": "Antecedência mínima para agendar",
        "text": "Na configuração atual, a cliente precisa marcar com pelo menos quatro horas de antecedência.",
        "number": 4
      },
      {
        "id": 6,
        "title": "Reserva com sinal de 50%",
        "text": "A cliente vê o valor total, o sinal e o restante para pagar pessoalmente, além da chave Pix com botão para copiar.",
        "number": 5
      },
      {
        "id": 7,
        "title": "Comprovante pelo WhatsApp",
        "text": "Após salvar o pedido, a cliente abre seu WhatsApp com uma mensagem pronta com serviços, valor, data e horário. Ela anexa o comprovante na conversa.",
        "number": 6
      },
      {
        "id": 8,
        "title": "Orientação para pagamento no cartão",
        "text": "A página informa que a cliente deve solicitar o link de pagamento pelo WhatsApp.",
        "number": 7
      },
      {
        "id": 10,
        "title": "Prazo de duas horas para confirmação",
        "text": "Sem confirmação nesse período, a reserva pendente expira e o horário é liberado automaticamente.",
        "number": 8
      },
      {
        "id": 11,
        "title": "“Meus agendamentos” para as clientes",
        "text": "A cliente acompanha seus novos pedidos no navegador em que agendou ou pelo link particular da reserva.",
        "number": 9
      }
    ]
  },
  {
    "id": "horarios",
    "title": "Para organizar seus horários",
    "items": [
      {
        "id": 4,
        "title": "Organização dos horários de trabalho",
        "text": "A agenda considera os dias de atendimento e a duração dos serviços para respeitar seu expediente.",
        "number": 10
      },
      {
        "id": 14,
        "title": "Agendamento manual",
        "text": "Cadastre pelo painel as clientes que marcarem pessoalmente ou diretamente pelo WhatsApp.",
        "number": 11
      },
      {
        "id": 15,
        "title": "Edição dos agendamentos",
        "text": "Altere nome, telefone, data, horário e observações, com verificação de conflitos de horário.",
        "number": 12
      },
      {
        "id": 16,
        "title": "Reservas para clientes fixas",
        "text": "Cadastre repetições de quinze em quinze dias, no mesmo horário, com verificação de disponibilidade.",
        "number": 13
      },
      {
        "id": 17,
        "title": "Bloqueio de dias e horários",
        "text": "Reserve intervalos, vários horários ou o dia inteiro para folgas e compromissos.",
        "number": 14
      }
    ]
  },
  {
    "id": "gestao",
    "title": "Para cuidar das suas clientes",
    "items": [
      {
        "id": 12,
        "title": "Painel administrativo exclusivo",
        "text": "Você administra os atendimentos em uma área restrita. As clientes não acessam seu painel.",
        "number": 15
      },
      {
        "id": 13,
        "title": "Visualização por dia e mês",
        "text": "Consulte o calendário e filtre pedidos confirmados, pendentes, cancelados e expirados.",
        "number": 16
      },
      {
        "id": 18,
        "title": "Cadastro e histórico das clientes",
        "text": "Consulte nomes, WhatsApp e atendimentos registrados.",
        "number": 17
      },
      {
        "id": 19,
        "title": "Bloqueio de clientes",
        "text": "Bloqueie ou desbloqueie novos agendamentos vinculados ao WhatsApp de uma cliente.",
        "number": 18
      },
      {
        "id": 22,
        "title": "Lembrete pelo WhatsApp",
        "text": "Abra uma mensagem pronta com os dados do atendimento e seus combinados. Você confere e envia manualmente.",
        "number": 19
      },
      {
        "id": 23,
        "title": "Observações particulares",
        "text": "Guarde anotações internas sobre os atendimentos, disponíveis somente no painel administrativo.",
        "number": 20
      }
    ]
  },
  {
    "id": "financeiro",
    "title": "Para acompanhar seus recebimentos",
    "items": [
      {
        "id": 9,
        "title": "Confirmação do pagamento pelo painel",
        "text": "Você confere o recebimento e confirma o agendamento. A conferência bancária é manual.",
        "number": 21
      },
      {
        "id": 20,
        "title": "Controle de faturamento",
        "text": "Acompanhe os valores previstos dos atendimentos confirmados e registre os pagamentos recebidos.",
        "number": 22
      },
      {
        "id": 21,
        "title": "Consulta de valores por cliente",
        "text": "Pesquise uma cliente e consulte seus atendimentos, pagamentos registrados, devoluções e valores em aberto no mês.",
        "number": 23
      }
    ]
  }
];
export function agendaWhatsappUrl(message) {return 'https://wa.me/'+agendaContactNumber+'?text='+encodeURIComponent(message);}
