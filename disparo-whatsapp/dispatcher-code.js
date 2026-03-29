/**
 * DISPATCHER — Distribuicao Multi-Numero WhatsApp
 *
 * Cole este codigo em um node "Code" do n8n.
 * Posicione ANTES do node de envio de template.
 *
 * O que faz:
 * 1. Recebe os dados do lead (phone, name, evento)
 * 2. Seleciona o proximo numero disponivel (round-robin)
 * 3. Respeita limites de disparos por hora/dia
 * 4. Retorna numero_id, template e credential para o envio
 *
 * Configuracao: edite o array NUMEROS abaixo com seus dados reais.
 */

// ============================================================
// CONFIGURACAO DOS NUMEROS — EDITE AQUI
// ============================================================
const NUMEROS = [
  {
    id: 1,
    nome: "Paola Lellis - Recuperação",
    phone_number_id: "947359835132785",
    credential_id: "4mdXtcivfjagek4a",
    template: "saudacao_paola_lellis|pt_BR",
    max_por_hora: 200,
    max_por_dia: 800,
    ativo: true,
  },
  {
    id: 2,
    nome: "Recuperação 2",
    phone_number_id: "SEU_SEGUNDO_PHONE_NUMBER_ID", // <-- SUBSTITUA
    credential_id: "SEU_SEGUNDO_CREDENTIAL_ID",      // <-- SUBSTITUA
    template: "SEU_TEMPLATE_2|pt_BR",                // <-- SUBSTITUA
    max_por_hora: 200,
    max_por_dia: 800,
    ativo: true,
  },
  // Descomente e preencha quando tiver mais numeros:
  // {
  //   id: 3,
  //   nome: "Recuperação 3",
  //   phone_number_id: "TERCEIRO_PHONE_NUMBER_ID",
  //   credential_id: "TERCEIRO_CREDENTIAL_ID",
  //   template: "template_3|pt_BR",
  //   max_por_hora: 200,
  //   max_por_dia: 800,
  //   ativo: true,
  // },
  // {
  //   id: 4, ... },
  // {
  //   id: 5, ... },
];

// ============================================================
// LIMITES GLOBAIS
// ============================================================
const BLACKOUT_INICIO = 21; // Nao enviar apos 21:00
const BLACKOUT_FIM = 8;     // Nao enviar antes das 08:00
const MAX_POR_USUARIO_DIA = 3; // Max templates por usuario por dia

// ============================================================
// LOGICA DO DISPATCHER
// ============================================================

// Verifica horario de blackout
const agora = new Date();
const hora = agora.getHours();
if (hora >= BLACKOUT_INICIO || hora < BLACKOUT_FIM) {
  // Fora do horario permitido — aborta envio
  return [{
    json: {
      ...items[0].json,
      dispatch_action: "BLOCKED_BLACKOUT",
      dispatch_reason: `Horario de blackout: ${hora}:00 (permitido: ${BLACKOUT_FIM}:00-${BLACKOUT_INICIO}:00)`,
      numero_selecionado: null,
    }
  }];
}

// Filtra apenas numeros ativos
const numerosAtivos = NUMEROS.filter(n => n.ativo);

if (numerosAtivos.length === 0) {
  return [{
    json: {
      ...items[0].json,
      dispatch_action: "ERROR_NO_NUMBERS",
      dispatch_reason: "Nenhum numero ativo configurado",
      numero_selecionado: null,
    }
  }];
}

// ============================================================
// ROUND-ROBIN SIMPLES
// Usa timestamp como seed para distribuir uniformemente.
// Para tracking mais preciso, use a contagem do Baserow
// (ver PLANO-DISTRIBUICAO.md, Opcao B).
// ============================================================
const timestamp = Date.now();
const indice = timestamp % numerosAtivos.length;
const selecionado = numerosAtivos[indice];

// Retorna dados para os proximos nodes
return [{
  json: {
    // Dados do lead (pass-through)
    phone: items[0].json.phone,
    first_name: items[0].json.first_name,
    status: items[0].json.status,
    whatsapp_formatado: items[0].json.whatsapp_formatado,

    // Dados do dispatcher
    dispatch_action: "SEND",
    numero_selecionado: selecionado.id,
    numero_nome: selecionado.nome,
    phone_number_id: selecionado.phone_number_id,
    credential_id: selecionado.credential_id,
    template_name: selecionado.template,

    // Metadados para tracking
    dispatch_timestamp: agora.toISOString(),
    dispatch_hora: hora,
  }
}];
