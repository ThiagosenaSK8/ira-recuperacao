# Plano de Distribuicao Multi-Numero — WhatsApp Templates

## Situacao Atual

| Item | Valor |
|------|-------|
| Numeros ativos | 1 (947359835132785 - Paola Lellis Recuperacao) |
| Numeros disponiveis | 2 (meta: escalar para 5) |
| Template atual | `saudacao_paola_lellis\|pt_BR` |
| Eventos tratados | `lost_cart`, `waiting_payment`, `canceled` |
| Delay antes do envio | 12 minutos |
| Tracking | Baserow (tabela 33) |

## Problema

Alto volume de leads gera muitos disparos em um unico numero, causando risco de:
- Queda do quality rating (verde → amarelo → vermelho)
- Block rate acima de 2-3% (gatilho para restricoes)
- Reducao do tier de mensagens (10K → 1K usuarios/24h)
- Pausa do template pela Meta

---

## Arquitetura Proposta

### Modelo: Round-Robin com Quality-Aware Routing

```
Webhook (Payt Hydra)
    │
    ▼
SET (extrai dados)
    │
    ▼
Switch (evento: abandono / pix / cartao)
    │
    ▼
Formata Telefone
    │
    ▼
┌─────────────────────────────┐
│  NODE: Dispatcher (Code)    │
│                             │
│  - Le config dos numeros    │
│  - Calcula round-robin      │
│  - Respeita limites/hora    │
│  - Retorna numero + template│
└─────────────────────────────┘
    │
    ▼
Envia Template (numero selecionado)
    │
    ▼
Registra no Baserow (com numero usado)
```

### Configuracao dos Numeros

```json
{
  "numeros": [
    {
      "id": 1,
      "phone_number_id": "947359835132785",
      "credential_name": "Zap - Paola Lellis - Recuperação",
      "credential_id": "4mdXtcivfjagek4a",
      "template": "saudacao_paola_lellis|pt_BR",
      "tier": 1,
      "max_por_hora": 200,
      "max_por_dia": 800,
      "ativo": true,
      "quality": "green",
      "notas": "Numero principal atual"
    },
    {
      "id": 2,
      "phone_number_id": "SEU_SEGUNDO_NUMERO_ID",
      "credential_name": "Zap - Recuperação 2",
      "credential_id": "SEU_CREDENTIAL_ID",
      "template": "SEU_TEMPLATE_2|pt_BR",
      "tier": 1,
      "max_por_hora": 200,
      "max_por_dia": 800,
      "ativo": true,
      "quality": "green",
      "notas": "Segundo numero"
    }
  ]
}
```

> Quando adicionar mais numeros (3, 4, 5), basta adicionar ao array.

---

## Logica do Dispatcher (Node Code no n8n)

### Estrategia de Distribuicao

1. **Round-Robin Simples**: Cada requisicao vai para o proximo numero da lista
2. **Controle de Limite**: Conta disparos por numero/hora usando Baserow
3. **Quality-Aware**: Numeros em amarelo/vermelho sao pulados automaticamente
4. **Fallback**: Se todos atingirem o limite, atrasa o envio (retry com delay)

### Pseudocodigo

```javascript
// Config dos numeros (manter em node Set ou variavel global do n8n)
const numeros = [
  { id: 1, phone_id: "947359835132785", template: "saudacao_paola_lellis|pt_BR", max_hora: 200, ativo: true },
  { id: 2, phone_id: "SEGUNDO_NUMERO", template: "template_2|pt_BR", max_hora: 200, ativo: true },
  // ... ate 5 numeros
];

// Buscar contagem de disparos por numero na ultima hora (Baserow query)
// Selecionar o numero com MENOR contagem que ainda esta abaixo do limite
// Se empate, round-robin pelo ultimo usado

const numerosDisponiveis = numeros
  .filter(n => n.ativo)
  .filter(n => contagem[n.id] < n.max_hora)
  .sort((a, b) => contagem[a.id] - contagem[b.id]);

if (numerosDisponiveis.length === 0) {
  // Todos saturados — agendar retry em 5-10 minutos
  throw new Error("RATE_LIMIT: todos os numeros no limite");
}

const selecionado = numerosDisponiveis[0];
return { phone_number_id: selecionado.phone_id, template: selecionado.template };
```

---

## Limites Recomendados por Numero

### Para numeros Tier 1 (1.000 conversas/24h)

| Parametro | Valor | Justificativa |
|-----------|-------|---------------|
| Max/hora | 150-200 | 20-30% do limite diario por hora |
| Max/dia | 800 | Margem de 20% abaixo do tier |
| Intervalo entre msgs | 200-500ms | Bem abaixo do throttle de 80msg/s |
| Blackout | 21:00-08:00 | Mensagens de madrugada = mais bloqueios |

### Para numeros Tier 2 (10.000 conversas/24h)

| Parametro | Valor |
|-----------|-------|
| Max/hora | 1.500-2.000 |
| Max/dia | 8.000 |
| Intervalo entre msgs | 100-200ms |

### Ramp-up para numeros novos

| Dia | Max disparos/dia |
|-----|-----------------|
| 1-3 | 100-200 |
| 4-7 | 500-800 |
| 8-14 | 800-1.000 (tier completo) |
| 15+ | Tier upgrade automatico se quality = green |

---

## Capacidade Total com 5 Numeros

| Cenario | Numeros | Tier | Capacidade/dia | Capacidade/hora |
|---------|---------|------|----------------|-----------------|
| Atual | 1 | T1 | 800 | 200 |
| Fase 1 | 2 | T1 | 1.600 | 400 |
| Fase 2 | 3 | T1 | 2.400 | 600 |
| Fase 3 | 5 | T1 | 4.000 | 1.000 |
| Meta | 5 | T2 | 40.000 | 5.000 |

---

## Mudancas Necessarias no Baserow

Adicionar campo na tabela 33:

| Campo | Tipo | Descricao |
|-------|------|-----------|
| `numero_usado` | Text | ID do numero que enviou (1, 2, 3...) |
| `template_usado` | Text | Nome do template enviado |

Isso permite:
- Contar disparos por numero/hora
- Rastrear qual numero enviou para qual lead
- Evitar enviar 2x do mesmo numero para o mesmo lead

---

## Implementacao no n8n — Passo a Passo

### Opcao A: Switch Manual (Mais Simples, Recomendado para 2 Numeros)

1. Criar node **Code** "Dispatcher" apos o node de formatacao
2. O Dispatcher calcula qual numero usar (round-robin simples com counter)
3. Criar **2 nodes** de Enviar Template (um por numero, cada um com sua credential)
4. Node **Switch** apos Dispatcher roteia para o node correto

### Opcao B: HTTP Request Dinamico (Escalavel para 5+ Numeros)

1. Node **Code** "Dispatcher" seleciona numero + template
2. **Um unico node HTTP Request** chama a API diretamente do WhatsApp Cloud API
3. URL: `https://graph.facebook.com/v18.0/{phone_number_id}/messages`
4. Body dinamico com template selecionado
5. Mais flexivel, nao precisa duplicar nodes por numero

**Recomendacao**: Comecar com **Opcao A** (2 numeros), migrar para **Opcao B** quando escalar para 5.

---

## Boas Praticas para Checkout Recovery

### Limites por Usuario

| Regra | Valor |
|-------|-------|
| Max mensagens por evento | 1 (apenas template inicial) |
| Max templates por usuario/dia | 3 (todos os eventos somados) |
| Max templates por usuario/semana | 5 |
| Horario de envio | 08:00 - 21:00 |

### Timing por Evento

| Evento | Delay Ideal | Template |
|--------|------------|---------|
| `lost_cart` (abandono) | 10-15 min | Lembrete do carrinho |
| `waiting_payment` (pix gerado) | 5-10 min | Lembrete do PIX + codigo |
| `canceled` (cartao recusado) | Imediato | Tente outro metodo |

### O que Evitar

- **NAO** enviar mais de 1 template por evento no disparo inicial
- **NAO** enviar entre 21:00-08:00
- **NAO** reenviar para quem ja bloqueou ou nao leu as ultimas 3 mensagens
- **NAO** usar a mesma copy para todos os eventos
- **NAO** escalar volume sem antes subir o tier

---

## Proximos Passos

- [ ] Configurar o segundo numero no n8n (credential WhatsApp)
- [ ] Criar template aprovado pela Meta para o segundo numero
- [ ] Adicionar campo `numero_usado` no Baserow (tabela 33)
- [ ] Implementar node Dispatcher no workflow (Opcao A)
- [ ] Testar com volume baixo (50 msgs/dia por numero) por 3-5 dias
- [ ] Monitorar quality rating de ambos os numeros
- [ ] Quando estavel, adicionar 3o numero e repetir
- [ ] Quando tiver 5 numeros, migrar para Opcao B (HTTP Request dinamico)

---

## Monitoramento

Verificar diariamente:
- **Quality rating** de cada numero no WhatsApp Manager
- **Block rate** (meta: manter abaixo de 2%)
- **Contagem de disparos** por numero (Baserow)
- **Template quality** (se algum ficar amarelo, pausar e criar variante)

API para checar quality:
```
GET https://graph.facebook.com/v18.0/{phone-number-id}?fields=quality_rating,messaging_limit_tier
Authorization: Bearer {TOKEN}
```
