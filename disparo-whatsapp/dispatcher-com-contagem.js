/**
 * DISPATCHER AVANCADO — Com Contagem Real de Disparos
 *
 * Use este dispatcher quando tiver o campo `numero_usado` no Baserow.
 * Ele recebe a contagem de disparos por numero (do node anterior)
 * e seleciona o numero com menor uso que ainda esta dentro do limite.
 *
 * Fluxo no n8n:
 * 1. Node Baserow: busca disparos da ultima hora agrupados por numero_usado
 * 2. Este node Code: seleciona o melhor numero
 * 3. Switch: roteia para o node de envio correto
 *
 * IMPORTANTE: Este node espera receber os dados de contagem
 * via $('Contagem Disparos').item.json
 * Ajuste o nome do node conforme seu workflow.
 */

// ============================================================
// CONFIGURACAO — mesma do dispatcher simples
// ============================================================
const NUMEROS = [
  {
    id: 1,
    phone_number_id: "947359835132785",
    credential_id: "4mdXtcivfjagek4a",
    template: "saudacao_paola_lellis|pt_BR",
    max_por_hora: 200,
    max_por_dia: 800,
    ativo: true,
  },
  {
    id: 2,
    phone_number_id: "SEU_SEGUNDO_PHONE_NUMBER_ID",
    credential_id: "SEU_SEGUNDO_CREDENTIAL_ID",
    template: "SEU_TEMPLATE_2|pt_BR",
    max_por_hora: 200,
    max_por_dia: 800,
    ativo: true,
  },
];

const BLACKOUT_INICIO = 21;
const BLACKOUT_FIM = 8;

// ============================================================
// LOGICA
// ============================================================

const agora = new Date();
const hora = agora.getHours();

// Blackout check
if (hora >= BLACKOUT_INICIO || hora < BLACKOUT_FIM) {
  return [{
    json: {
      ...items[0].json,
      dispatch_action: "BLOCKED_BLACKOUT",
      numero_selecionado: null,
    }
  }];
}

// Contagem de disparos por numero na ultima hora
// Espera formato: { "1": 45, "2": 32 } (id do numero: contagem)
// Se nao tiver o node de contagem, usa 0 para todos
let contagem = {};
try {
  // Tenta pegar contagem do node anterior
  // Ajuste "Contagem Disparos" para o nome real do seu node
  const contagemRaw = $('Contagem Disparos').item.json;
  contagem = contagemRaw || {};
} catch (e) {
  // Se nao encontrar, assume 0 para todos
  NUMEROS.forEach(n => { contagem[n.id] = 0; });
}

// Filtra numeros ativos e dentro do limite
const numerosDisponiveis = NUMEROS
  .filter(n => n.ativo)
  .filter(n => (contagem[n.id] || 0) < n.max_por_hora)
  .sort((a, b) => (contagem[a.id] || 0) - (contagem[b.id] || 0));

if (numerosDisponiveis.length === 0) {
  // Todos os numeros no limite — sinaliza para retry
  return [{
    json: {
      ...items[0].json,
      dispatch_action: "RATE_LIMITED",
      dispatch_reason: "Todos os numeros atingiram o limite por hora. Retry em 10 min.",
      numero_selecionado: null,
      contagem_atual: contagem,
    }
  }];
}

// Seleciona o numero com MENOR contagem (distribuicao equilibrada)
const selecionado = numerosDisponiveis[0];

return [{
  json: {
    // Pass-through dos dados do lead
    phone: items[0].json.phone,
    first_name: items[0].json.first_name,
    status: items[0].json.status,
    whatsapp_formatado: items[0].json.whatsapp_formatado,

    // Dados do dispatch
    dispatch_action: "SEND",
    numero_selecionado: selecionado.id,
    phone_number_id: selecionado.phone_number_id,
    credential_id: selecionado.credential_id,
    template_name: selecionado.template,
    contagem_numero: contagem[selecionado.id] || 0,

    // Para salvar no Baserow
    numero_usado: String(selecionado.id),
    template_usado: selecionado.template,
    dispatch_timestamp: agora.toISOString(),
  }
}];
