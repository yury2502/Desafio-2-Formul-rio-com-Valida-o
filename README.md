# Formulário de inscrição com validação · Desafio 2

Formulário de inscrição do **Programa Trilhas**, desenvolvido como Desafio 2 do curso. A página foi construída a partir de um layout e valida os dados com JavaScript antes do envio.

🔗 **Acesse:** https://yury2502.github.io/Desafio-2-Formul-rio-com-Valida-o/

![Tela do formulário](assats/preview.png)

## 🎯 Objetivo

Praticar a construção de formulários em HTML, a estilização com CSS e a validação de dados com JavaScript, mostrando mensagens de erro claras para quem está preenchendo.

## 🛠️ Tecnologias

- HTML5
- CSS3 (Flexbox e media queries)
- JavaScript

## ✨ Funcionalidades

- Campos de nome completo, data de nascimento, CPF, sexo, e-mail e telefone
- **Validação** de cada campo, com mensagem de erro abaixo dele e borda em destaque:
  - nome com pelo menos nome e sobrenome
  - data de nascimento obrigatória e que não pode ser no futuro
  - CPF conferido pelos **dígitos verificadores**
  - e-mail em formato válido
  - telefone com DDD, fixo ou celular
  - aceite obrigatório dos termos e da política de privacidade
- **Máscaras** automáticas para CPF (`000.000.000-00`) e telefone (`(00) 00000-0000`)
- Os erros somem enquanto o campo é corrigido
- Layout responsivo: no celular, o painel com a ilustração vai para baixo do formulário

## 📁 Estrutura

```
├── index.html   # Estrutura do formulário
├── estilo.css   # Estilos e responsividade
├── script.js    # Validações e máscaras
└── assats/      # Ilustração e logos
```

## ▶️ Como executar

Não precisa instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/yury2502/Desafio-2-Formul-rio-com-Valida-o.git
   ```
2. Abra o arquivo `index.html` no navegador.

## 👤 Autor

**Victor Gabriel Serra**
[Portfólio](https://victorgabrielserra2008-boop.github.io/Meu-Portif-lio-gbl/) · [LinkedIn](https://www.linkedin.com/in/victor-gabriel-serra-028a95422)
