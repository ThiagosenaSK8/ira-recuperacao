# Templates para Aprovacao — Copiar e Colar no WhatsApp Manager

Substitua `SEU_DOMINIO` pelo dominio onde vai hospedar as paginas.

---

## 1. ABANDONO — Mensagem 1

- **Nome:** `recuperacao_abandono_01`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
Oi {{1}}, tudo bem? Aqui e a Paola! 😊

Vi que voce demonstrou interesse no nosso conteudo e preparei uma surpresa especial pra voce.

Clique no botao abaixo pra conferir!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Conferir minha surpresa`
  - URL: `https://SEU_DOMINIO/pages/abandono-msg1.html?nome={{1}}`

---

## 2. ABANDONO — Mensagem 2

- **Nome:** `recuperacao_abandono_02`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
{{1}}, queria compartilhar algo com voce que pode mudar seu dia. 💛

Preparei um conteudo exclusivo pensando em voce. Da uma olhada!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Ver conteudo exclusivo`
  - URL: `https://SEU_DOMINIO/pages/abandono-msg2.html?nome={{1}}`

---

## 3. ABANDONO — Mensagem 3

- **Nome:** `recuperacao_abandono_03`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
{{1}}, tenho uma condicao especial disponivel pra voce por tempo limitado. ✨

Confira os detalhes clicando no botao abaixo!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Ver condicao especial`
  - URL: `https://SEU_DOMINIO/pages/abandono-msg3.html?nome={{1}}`

---

## 4. PIX GERADO — Mensagem 1

- **Nome:** `recuperacao_pix_01`
- **Categoria:** UTILITY
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
Oi {{1}}, aqui e a Paola! 😊

Vi que voce iniciou uma inscricao e queria te ajudar a concluir. Preparei uma mensagem especial pra voce.
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Ver mensagem`
  - URL: `https://SEU_DOMINIO/pages/pix-msg1.html?nome={{1}}`

---

## 5. PIX GERADO — Mensagem 2

- **Nome:** `recuperacao_pix_02`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
{{1}}, queria compartilhar com voce algo que esta transformando a vida de muitas mulheres. 💕

Da uma olhada, acho que voce vai gostar!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Quero ver`
  - URL: `https://SEU_DOMINIO/pages/pix-msg2.html?nome={{1}}`

---

## 6. PIX GERADO — Mensagem 3

- **Nome:** `recuperacao_pix_03`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
{{1}}, tenho uma condicao exclusiva disponivel pra voce. ✨

Confira os detalhes clicando no botao!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Ver detalhes`
  - URL: `https://SEU_DOMINIO/pages/pix-msg3.html?nome={{1}}`

---

## 7. CANCELADO — Mensagem 1

- **Nome:** `recuperacao_cancelado_01`
- **Categoria:** UTILITY
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
Oi {{1}}, aqui e a Paola! 😊

Percebi que houve um probleminha com sua inscricao e quero te ajudar. Preparei algo especial pra voce.
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Ver mensagem`
  - URL: `https://SEU_DOMINIO/pages/cancelado-msg1.html?nome={{1}}`

---

## 8. CANCELADO — Mensagem 2

- **Nome:** `recuperacao_cancelado_02`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
{{1}}, separei um conteudo com depoimentos de alunas que estao tendo resultados incriveis. 💛

Acho que voce vai se identificar!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Ver depoimentos`
  - URL: `https://SEU_DOMINIO/pages/cancelado-msg2.html?nome={{1}}`

---

## 9. CANCELADO — Mensagem 3

- **Nome:** `recuperacao_cancelado_03`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
{{1}}, tenho uma condicao super especial disponivel pra voce. ✨

Confira antes que expire!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Conferir agora`
  - URL: `https://SEU_DOMINIO/pages/cancelado-msg3.html?nome={{1}}`

---

## TEMPLATE INICIAL (Disparo de Templates — workflow principal)

Este e o template que o Dispatcher envia logo apos o evento de checkout.
Substitui o `saudacao_01` atual.

- **Nome:** `saudacao_recuperacao_01`
- **Categoria:** MARKETING
- **Idioma:** Portugues (BR)
- **Header:** Nenhum
- **Body:**

```
Oi {{1}}, aqui e a Paola! 😊

Que bom que voce chegou ate aqui. Preparei algo muito especial pra voce.

Clique no botao abaixo pra ver!
```

- **Footer:** Nenhum
- **Botao:** Call to Action → Acessar site
  - Texto: `Ver meu presente`
  - URL: `https://SEU_DOMINIO/pages/abandono-msg1.html?nome={{1}}`

> **Nota:** Este template e o ponto de entrada. A URL do botao deve ser dinamica
> no n8n, apontando para a pagina correta conforme o evento (abandono/pix/cancelado).

---

## CHECKLIST ANTES DE ENVIAR PARA APROVACAO

- [ ] Substituir `SEU_DOMINIO` pelo dominio real em todas as URLs
- [ ] Hospedar as 9 paginas HTML no dominio
- [ ] Testar cada URL no celular para garantir que carrega corretamente
- [ ] Verificar que o parametro `?nome=Teste` funciona (aparece o nome na pagina)
- [ ] Criar os templates no WhatsApp Manager — um por um
- [ ] Aguardar aprovacao (geralmente 24-48h)
- [ ] Apos aprovado, atualizar os nomes dos templates no workflow n8n
