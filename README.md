# 🚀 Fin AI - Assistente de Planejamento Financeiro Inteligente

> Planeje suas metas financeiras, calcule a economia necessária e receba diagnósticos e estratégias personalizadas geradas por Inteligência Artificial (Google Gemini).

![React](https://img.shields.io/badge/React-61dafb?style=for-the-badge&logo=react&labelColor=000)&nbsp;
![Gemini AI](https://img.shields.io/badge/Google_Gemini-8e75b2?style=for-the-badge&logo=google-gemini&labelColor=000)&nbsp;
![TypeScript](https://img.shields.io/badge/Typescript-3178c6?style=for-the-badge&logo=typescript&labelColor=000)&nbsp;
![Tailwind CSS](https://img.shields.io/badge/Tailwindcss-06b6d4?style=for-the-badge&logo=tailwindcss&labelColor=000)&nbsp;
![Vite](https://img.shields.io/badge/Vite-9135ff?style=for-the-badge&logo=vite&labelColor=000)&nbsp;

---

## 📌 Sobre o Projeto

O **Fin AI** é uma aplicação web desenvolvida com React 19, TypeScript e Tailwind CSS 4 que auxilia os usuários no planejamento e na conquista de seus objetivos financeiros.

A aplicação realiza cálculos precisos de economia mensal com base na renda, despesas fixas e dívidas do usuário. Em seguida, conecta-se com a **API do Google Gemini** para fornecer uma análise profunda sobre a viabilidade da meta, oferecendo recomendações práticas de redução de custos, sugestões para renda extra, estratégias de investimento e incentivo motivacional.

---

## ✨ Funcionalidades

- 🟢 **Simulação de Metas Financeiras:** Formulário intuitivo para entrada de dados de renda, custos fixos, parcelas/dívidas, nome do objetivo, valor alvo e prazo desejado em meses.
- 🟢 **Cálculo de Economia Mensal:** Apresentação clara do valor exato a ser economizado mês a mês para alcançar o objetivo.
- 🟢 **Diagnóstico Inteligente via IA (Google Gemini):** Análise automatizada classificando o plano em _Viável_, _Requer Ajustes_ ou _Inviável_, acompanhada de orientações financeiras personalizadas.
- 🟢 **Planos de Ação Personalizados:** Sugestões práticas divididas em corte de gastos, geração de renda extra e introdução a investimentos adequados ao perfil.
- 🟢 **Histórico Local de Simulações:** Armazenamento no navegador (`LocalStorage`) de simulações realizadas para consulta rápida ou exclusão posterior.
- 🟢 **Tema Claro/Escuro (Dark/Light Mode):** Suporte nativo a alternância de temas visuais para melhor experiência do usuário.

---

## 🛠️ Tecnologias Utilizadas

- **Linguagem:** TypeScript
- **Biblioteca Principal:** React 19
- **Bundler & Dev Server:** Vite 6
- **Estilização:** Tailwind CSS 4 & `@fontsource/inter`
- **Roteamento:** React Router DOM v7
- **Inteligência Artificial:** Google Gemini API (`gemini-flash-latest`)
- **Ícones:** Lucide React
- **Qualidade de Código:** ESLint 10, Prettier (com plugin Tailwind CSS)

---

## ⚙️ Pré-requisitos

Antes de iniciar, certifique-se de ter instalado em sua máquina:

- [**Node.js**](https://nodejs.org/) (versão 18.0.0 ou superior recomendada)
- **npm** (incluso no Node.js) ou outro gerenciador de pacotes (Yarn / pnpm)
- Uma chave de API do **Google Gemini** ([Obter chave no Google AI Studio](https://aistudio.google.com/))

---

## 🚀 Como Rodar o Projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/willvbgomes/fin-ai.git
cd fin-ai
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as Variáveis de Ambiente

Crie um arquivo `.env.local` (ou `.env`) na raiz do projeto com base no `.env.example`:

```bash
cp .env.example .env.local
```

Abra o arquivo `.env.local` e insira sua chave da API do Gemini:

```env
VITE_GEMINI_API_KEY=sua_chave_api_aqui
```

| Variável              | Descrição                                                                | Obrigatório |
| :-------------------- | :----------------------------------------------------------------------- | :---------- |
| `VITE_GEMINI_API_KEY` | Chave de API do Google Gemini para geração dos diagnósticos financeiros. | **Sim**     |

### 4. Executar a Aplicação em Modo de Desenvolvimento

```bash
npm run dev
```

Acesse a aplicação no navegador através do endereço exibido no terminal (geralmente `http://localhost:5173`).

---

## 🛠️ Outros Comandos Disponíveis

| Comando            | Descrição                                                                                      |
| :----------------- | :--------------------------------------------------------------------------------------------- |
| `npm run build`    | Executa a verificação de tipos com o TypeScript (`tsc -b`) e realiza a compilação de produção. |
| `npm run lint`     | Executa a verificação de linting no código fonte utilizando ESLint.                            |
| `npm run lint:fix` | Corrige automaticamente problemas de código detectados pelo ESLint.                            |
| `npm run preview`  | Executa um servidor local para visualizar a versão compilada de produção.                      |

---

## 📁 Estrutura do Repositório

```text
fin-ai/
├── public/              # Arquivos estáticos da aplicação
├── src/
│   ├── assets/          # Logotipos e recursos visuais
│   ├── components/      # Componentes React reutilizáveis
│   │   └── layout/      # Estruturas e formulários de layout da aplicação
│   ├── contexts/        # Contextos React (ex: gerenciador de tema Dark/Light)
│   ├── data/            # Dados e perguntas estruturadas
│   ├── hooks/           # Hooks customizados (ex: gerenciamento de LocalStorage)
│   ├── pages/           # Telas da aplicação (Simulação, Resultado, Histórico)
│   ├── services/        # Serviço de integração com a API do Google Gemini
│   ├── styles/          # Definições de estilos globais
│   ├── app.tsx          # Componente principal do App
│   ├── main.tsx         # Ponto de entrada do React
│   ├── router.tsx       # Configuração de rotas da aplicação
│   └── utils.ts         # Utilitários de formação e cálculos financeiros
├── .env.example         # Arquivo modelo de variáveis de ambiente
├── eslint.config.js     # Configurações do linter ESLint
├── package.json         # Manifesto de dependências e scripts do Node
├── tsconfig.json        # Configuração do TypeScript
└── vite.config.ts       # Configuração do bundler Vite
```

---

## 📄 Licença

Este projeto é de uso livre para fins de estudo e aprimoramento.
