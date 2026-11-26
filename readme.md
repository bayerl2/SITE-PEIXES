# Peixes de Água Doce do Brasil

Página com características sobre peixes e com uma calculadora de ração diária para lagos e açudes.

Projeto da Avaliação Prática de **Programação de Aplicativos** – Curso Técnico em Desenvolvimento de Sistemas, SENAI/SC.

- **Estudante:** Emanuele bayerl
- **Professor:** Ewerton de Oliveira Cercal
- **Turma:** TDSEM25M1

## Como executar

Não precisa instalar nada. Baixe ou clone o repositório e abra o `index.html` no navegador.

## Estrutura

```
pagina-tema-livre/
├── index.html
├── css/style.css
├── js/script.js
├── img/
└── README.md
```

## Calculadora de ração

O usuário informa **espécie**, **quantidade de peixes** e **peso médio (g)**.

- Peso total (kg) = quantidade × peso médio ÷ 1000
- Ração por dia (kg) = peso total × percentual da espécie
- Ração em 30 dias = ração por dia × 30

Percentuais usados (valores didáticos aproximados): tilápia 3%, traíra 3%, acará 3%, tambaqui 2,5%, pacu 2,5%, lambari 4%.

### Regras de validação

| Campo | Regra |
|---|---|
| Espécie | obrigatória, deve ser uma das opções da lista |
| Quantidade | obrigatória, número inteiro, maior que 0 e até 100.000 |
| Peso médio | obrigatório, número maior que 0 e até 50.000 g (aceita vírgula) |

Os erros são lançados como exceções (`ErroValidacao`) e tratados com `try/catch`, mostrando a mensagem embaixo do campo.

## Testes realizados

| # | Entrada | Esperado | Resultado |
|---|---|---|---|
| 1 | Tudo em branco | Mensagem pedindo a espécie | _(preencher)_ |
| 2 | Espécie escolhida, quantidade vazia | "Preencha a quantidade de peixes." | _(preencher)_ |
| 3 | Quantidade `-5` | "A quantidade deve ser maior que zero." | _(preencher)_ |
| 4 | Quantidade `2,5` | Pede número inteiro | _(preencher)_ |
| 5 | Peso `0` | "O peso médio deve ser maior que zero." | _(preencher)_ |
| 6 | Peso `999999` | Mensagem de peso máximo | _(preencher)_ |
| 7 | Tilápia, `100` peixes, `500` g | 50,00 kg de peixe; 1,50 kg de ração/dia; 45,00 kg em 30 dias | _(preencher)_ |
| 8 | Erro seguido de envio válido | Página continua funcionando | _(preencher)_ |

## Origem das imagens

| Arquivo | Origem / autor | Licença |
|---|---|---|
| traira.png | 
| tilapia.png | 
| tambaqui.png | 
| pacu.png | 
| lambari.png |
| cara.png | 

*as fotos foram geradas por IA 