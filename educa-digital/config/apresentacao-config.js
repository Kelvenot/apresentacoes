/**
 * CONFIGURAÇÃO CENTRAL DA APRESENTAÇÃO — EDUCA+ DIGITAL
 * Alinhada ao documento 3.4 — Roteiro do pitch (Grupo 5 — Conecta Jovem)
 * e às orientações de mentoria pré-banca.
 */
window.EDUCA_PITCH_CONFIG = {
  projeto: {
    nome: "Educa+ Digital",
    grupo: "Grupo 5 — Conecta Jovem",
    slogan: "Antes de cair em um golpe, aprenda a reconhecê-lo.",
    subtitulo:
      "Simulador interativo de celular para ensinar pessoas idosas a reconhecer golpes na prática.",
    evento: "Grupo 5 • Conecta Jovem",
    tempoTotal: "6 min",
    data: "2026",
    logo: "assets/logo/logo-educa-digital.png",
    icone: "assets/logo/icone-educa-512.png",
    urlApp: "https://educa-digital.pages.dev",
    qrImagem: "assets/qr-app.png"
  },

  // Ordem oficial dos 12 slides (1 persona por página)
  equipe: [
    {
      id: 1,
      nome: "Mariana",
      papel: "Abertura, Personas & Para quem",
      bloco: "Slides 1–4",
      tempo: "1min05s",
      cor: "#0B72FF"
    },
    {
      id: 2,
      nome: "Kelven Otávio",
      papel: "Dados Reais & Voz 60+",
      bloco: "Slides 5–6",
      tempo: "35s",
      cor: "#092456"
    },
    {
      id: 3,
      nome: "Felipe Euclides",
      papel: "Solução & Demonstração",
      bloco: "Slides 7–8",
      tempo: "2min00s",
      cor: "#08A64A"
    },
    {
      id: 4,
      nome: "Matheus Martins",
      papel: "Como foi feito & Aprendizados",
      bloco: "Slides 9–10",
      tempo: "1min25s",
      cor: "#0284C7"
    },
    {
      id: 5,
      nome: "Enzo",
      papel: "Próximos Passos & Encerramento",
      bloco: "Slides 11–12",
      tempo: "40s",
      cor: "#0F766E"
    }
  ],

  // Manchetes reais verificadas com veículo para evidenciar a dor social
  manchetes: [
    {
      veiculo: "G1",
      secao: "Segurança Pública",
      titulo: "Minas Gerais registra 120 golpes contra idosos por dia; veja os mais comuns",
      destaque: "Recorrência diária de fraudes direcionadas à população 60+."
    },
    {
      veiculo: "G1",
      secao: "Estelionato Digital",
      titulo: "'Golpe do falso familiar': homem perde R$ 10 mil ao ajudar 'filho'",
      destaque: "Urgência emocional via WhatsApp levando a transferências via Pix."
    },
    {
      veiculo: "CNN Brasil",
      secao: "Nacional",
      titulo: "Operação mira esquema de golpes bancários contra idosos em SP",
      destaque: "Falsas centrais e abordagens bancárias mirando aposentados."
    },
    {
      veiculo: "G1",
      secao: "Economia & Fraudes",
      titulo: "Veja como funcionava golpe contra idosos que movimentou mais de R$ 7 milhões",
      destaque: "Quadrilhas organizadas explorando baixa familiaridade digital."
    }
  ],

  // Dados reais do Roteiro 3.4
  dadosProblema: [
    {
      valor: "80%",
      rotulo: "acessam só pelo celular",
      fonte: "TIC Domicílios 2024 (Cetic.br) — usuários de internet 60+"
    },
    {
      valor: "42%",
      rotulo: "começam pelo WhatsApp",
      fonte: "Estudo Silverguard (2023) — golpes com Pix relatados nessa faixa"
    },
    {
      valor: "19%",
      rotulo: "começam por telefone",
      fonte: "Estudo Silverguard (2023) — ligações e falsas centrais"
    }
  ],

  // Observações reais dos testes preliminares (substituir pelas falas reais dos 3 a 5 idosos assim que coletadas)
  depoimentosReais: [
    {
      fala: "Os 2 primeiros participantes concluíram as atividades sem ajuda, com nota média 9,25/10.",
      autor: "Testes preliminares (18 e 45 anos)",
      contexto: "Validação inicial de fluxo e clareza da interface"
    },
    {
      fala: "Simplificamos o acesso para entrar como visitante e contextualizamos melhor o Modo Livre antes da rodada com 3 a 5 idosos.",
      autor: "Evolução orientada a testes",
      contexto: "Próxima etapa: registrar falas reais do público 60+"
    }
  ],

  // Linha do tempo real baseada no repositório EuclidesDuarte-DEV/educa-digital (523 commits, 163 branches, 159 PRs)
  linhaDoTempo: {
    resumo: [
      { rotulo: "523 commits", tom: "blue" },
      { rotulo: "163 branches", tom: "blue" },
      { rotulo: "159 pull requests", tom: "green" },
      { rotulo: "Set – Dez 2026", tom: "blue" }
    ],
    marcos: [
      {
        numero: "01",
        periodo: "Set – Out",
        versao: "Base & Beta",
        titulo: "Protótipo inicial",
        descricao: "Criação do simulador web e das primeiras trilhas práticas (14/set e 19/out).",
        destaque: false
      },
      {
        numero: "02",
        periodo: "11–13 Nov",
        versao: "V111.47 – V111.60",
        titulo: "IA, Voz e Mobile",
        descricao: "Modo Livre com IA, LIA com voz Kokoro + Gemma 4 na Cloudflare e apps Android/iOS Swift.",
        destaque: false
      },
      {
        numero: "03",
        periodo: "15–21 Nov",
        versao: "V111.72 – V112.00",
        titulo: "Design System & Neural",
        descricao: "Reflow validado em 1.800 testes de tela, 6 trilhas padronizadas e Neural D1 com RAG opt-in.",
        destaque: false
      },
      {
        numero: "04",
        periodo: "22–26 Nov",
        versao: "V112.12 – V112.84",
        titulo: "Segurança & WCAG 2.2",
        descricao: "Golpe do falso familiar com foto no WhatsApp, IA com saída fechada e auditoria WCAG 2.2 AA.",
        destaque: false
      },
      {
        numero: "05",
        periodo: "27 Nov – 04 Dez",
        versao: "V112.89 – V112.94",
        titulo: "Testes & Modo Convidado",
        descricao: "Rollback seguro após testes de 38 fluxos, 7 desafios no Modo Livre e entrada sem cadastro.",
        destaque: true
      }
    ]
  }
};
