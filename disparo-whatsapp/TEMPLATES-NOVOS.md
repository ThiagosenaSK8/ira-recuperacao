# Templates WhatsApp — Versao Segura (Link para Pagina)

Os templates abaixo sao neutros e seguros para aprovacao da Meta.
O conteudo de venda fica nas paginas HTML, fora do WhatsApp.

## Como funciona

```
Template (aprovado pela Meta, neutro)
  → Lead clica no botao
    → Pagina HTML com a copy completa
      → CTA para checkout
```

## URLs das paginas

Substitua `SEU_DOMINIO` pelo dominio onde hospedar as paginas.
O parametro `?nome=` sera preenchido dinamicamente pelo n8n.

---

## EVENTO: ABANDONO DE CARRINHO

### Template: abandono_msg1
**Categoria:** MARKETING
**Idioma:** pt_BR

```
Oi {{1}}, tudo bem? Aqui e a Paola!

Vi que voce demonstrou interesse no nosso conteudo e preparei uma surpresa especial pra voce.

Clique no botao abaixo pra conferir!
```
**Botao:** `Conferir minha surpresa` → `https://SEU_DOMINIO/pages/abandono-msg1.html?nome={{1}}`

---

### Template: abandono_msg2
**Categoria:** MARKETING
**Idioma:** pt_BR

```
{{1}}, queria compartilhar algo com voce que pode mudar seu dia.

Preparei um conteudo exclusivo pensando em voce. Da uma olhada!
```
**Botao:** `Ver conteudo` → `https://SEU_DOMINIO/pages/abandono-msg2.html?nome={{1}}`

---

### Template: abandono_msg3
**Categoria:** MARKETING
**Idioma:** pt_BR

```
{{1}}, tenho uma condicao especial disponivel pra voce por tempo limitado.

Confira os detalhes antes que expire!
```
**Botao:** `Ver condicao especial` → `https://SEU_DOMINIO/pages/abandono-msg3.html?nome={{1}}`

---

## EVENTO: PIX GERADO (NAO PAGO)

### Template: pix_msg1
**Categoria:** UTILITY
**Idioma:** pt_BR

```
Oi {{1}}, aqui e a Paola!

Vi que voce iniciou uma inscricao e queria te ajudar a concluir. Preparei uma mensagem especial pra voce.
```
**Botao:** `Ver mensagem` → `https://SEU_DOMINIO/pages/pix-msg1.html?nome={{1}}`

---

### Template: pix_msg2
**Categoria:** MARKETING
**Idioma:** pt_BR

```
{{1}}, queria compartilhar com voce algo que esta transformando a vida de muitas mulheres.

Da uma olhada, acho que voce vai gostar!
```
**Botao:** `Quero ver` → `https://SEU_DOMINIO/pages/pix-msg2.html?nome={{1}}`

---

### Template: pix_msg3
**Categoria:** MARKETING
**Idioma:** pt_BR

```
{{1}}, tenho uma condicao exclusiva disponivel pra voce.

Confira os detalhes!
```
**Botao:** `Ver detalhes` → `https://SEU_DOMINIO/pages/pix-msg3.html?nome={{1}}`

---

## EVENTO: CARTAO CANCELADO/RECUSADO

### Template: cancelado_msg1
**Categoria:** UTILITY
**Idioma:** pt_BR

```
Oi {{1}}, aqui e a Paola!

Percebi que houve um probleminha com sua inscricao e quero te ajudar. Preparei algo especial pra voce.
```
**Botao:** `Ver mensagem` → `https://SEU_DOMINIO/pages/cancelado-msg1.html?nome={{1}}`

---

### Template: cancelado_msg2
**Categoria:** MARKETING
**Idioma:** pt_BR

```
{{1}}, separei um conteudo com depoimentos de alunas que estao tendo resultados incriveis.

Acho que voce vai se identificar!
```
**Botao:** `Ver depoimentos` → `https://SEU_DOMINIO/pages/cancelado-msg2.html?nome={{1}}`

---

### Template: cancelado_msg3
**Categoria:** MARKETING
**Idioma:** pt_BR

```
{{1}}, tenho uma condicao super especial disponivel pra voce.

Confira antes que expire!
```
**Botao:** `Conferir agora` → `https://SEU_DOMINIO/pages/cancelado-msg3.html?nome={{1}}`

---

## REGRAS DOS TEMPLATES

1. **Categoria correta**: pix_msg1 e cancelado_msg1 sao UTILITY (transacional). O resto e MARKETING.
2. **Sem promessas de renda** — nada de valores (R$100, R$300/dia)
3. **Sem marcas de terceiros** — nada de "Google", "Super Salarios"
4. **Sem urgencia falsa** — no maximo "por tempo limitado" (generico)
5. **Sem preco** — nao mencionar valores, descontos, porcentagens
6. **Botao com URL** — o botao e aprovado junto com o template pela Meta

## NOTA SOBRE O WORKFLOW N8N

No workflow de disparo, em vez de enviar 17 mensagens via Chatwoot:
- Enviar 1 template com botao (via WhatsApp Cloud API)
- O lead clica e ve tudo na pagina
- Se nao clicar, enviar o proximo template apos o delay (30min / 2h)
- Max 3 templates por evento (msg1, msg2, msg3)

Isso reduz de **51 mensagens** para **3 templates** por lead por evento.
