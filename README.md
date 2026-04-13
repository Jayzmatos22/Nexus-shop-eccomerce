# 🛒 Nexus Shop - E-commerce 

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

<p align="center">
  <img src="src/assets/nexusShopProject/nexus-shop-loja.png" alt="Nexus Shop - Vitrine da Loja" width="100%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.5);">
</p>

---

## 📝 Sobre o Projeto

O **Nexus Shop** é uma plataforma de e-commerce moderna e responsiva, desenvolvida com um design *Dark Theme* premium. O projeto simula um ecossistema completo de loja online, desde a vitrine de produtos consumindo uma API real até a gestão avançada de perfil e dados bancários do utilizador.

O foco principal deste desenvolvimento foi a aplicação de conceitos avançados de React, como **Imutabilidade**, **Sincronização de Estado Global** via Custom Events e **Persistência de Dados** com LocalStorage.

---

## 📸 Galeria de Telas

<p align="center">
  <img src="src/assets/nexusShopProject/nexus-shop-login.png" alt="Tela de Login" width="49%">
  <img src="src/assets/nexusShopProject/nexus-shop-register.png" alt="Tela de Registro" width="49%">
</p>
<p align="center">
  <img src="src/assets/nexusShopProject/nexus-shop-Cart.png" alt="Carrinho de Compras" width="49%">
  <img src="src/assets/nexusShopProject/nexus-shop-profile.png" alt="Perfil do Usuário" width="49%">
</p>
<p align="center">
  <img src="src/assets/nexusShopProject/nexus-shop-bank.png" alt="Dados Bancários e Cartão Interativo" width="80%">
</p>

---

## ✨ Funcionalidades Principais

- **🛍️ Vitrine Dinâmica:** Consumo da *Fake Store API* para listagem de produtos com sistema de avaliação (estrelas) e feedback visual.
- **🛒 Carrinho Inteligente:** Sistema de adição de produtos com cálculo automático de subtotal, controle de quantidade e contador em tempo real no Header utilizando `window.dispatchEvent`.
- **🔐 Autenticação Simulada:** Fluxos completos de Login e Registo de utilizadores com persistência em base de dados local (`localStorage`).
- **💳 Gestão Bancária:** Interface com um **Cartão de Crédito Interativo** que reflete os dados digitados pelo utilizador em tempo real, com formatação de máscara.
- **👤 Perfil do Utilizador:** Leitura e edição de dados pessoais com validação rigorosa de campos (Regex para e-mail e regras de segurança para senhas).
- **📱 Interface UX/UI:** Sidebar lateral de navegação fixa, botões com efeito *hover*, design sombrio com detalhes em ciano (efeitos de neon/glow).

---

## 🚀 Tecnologias Utilizadas

- **HTML5 & CSS3:** Estrutura semântica e base visual.
- **JavaScript (ES6+):** Lógica central de negócio e manipulação de eventos globais.
- **React + TypeScript:** Base do projeto para um código fortemente tipado, modular e escalável.
- **Tailwind CSS:** Estilização ágil baseada em utilitários, garantindo um design fluido e grid responsivo.
- **Lucide React:** Biblioteca de ícones vetoriais modernos.
- **React Router DOM:** Gestão de rotas e navegação Single Page Application (SPA).
- **React Hot Toast:** Notificações de sistema elegantes e não intrusivas.

---

## 📁 Estrutura Completa do Projeto

Abaixo, a organização detalhada de cada arquivo e diretório do sistema:

```text
NEXUS-SHOP/
├── node_modules/             # Dependências instaladas (ignorado pelo Git)
├── public/                   # Recursos estáticos acessíveis diretamente
│   └── favicon.svg           # Ícone da aba do navegador
├── src/                      # Código fonte da aplicação
│   ├── api/                  # Integração com serviços externos
│   │   └── FakeShopApi.ts    # Fetch e tradução dos dados da API
│   ├── assets/               # Imagens e recursos visuais
│   │   └── nexusShopProject/ # Capturas de tela (Prints do App)
│   ├── components/           # Componentes e Páginas da aplicação
│   │   ├── BankDataUser.tsx  # Registro inicial de dados bancários
│   │   ├── CartToBuy.tsx     # Página de checkout e carrinho
│   │   ├── InfoBankPage.tsx  # Visualização/Edição de cartão salvo
│   │   ├── LoginPage.tsx     # Tela de acesso de usuários
│   │   ├── MainPageShop.tsx  # Vitrine de produtos (Shop)
│   │   ├── ProfilePage.tsx   # Gerenciamento de perfil de usuário
│   │   ├── RegisterPage.tsx  # Tela de cadastro de novos usuários
│   │   └── Sidebar.tsx       # Menu de navegação lateral fixa
│   ├── types/                # Definições de tipos do TypeScript
│   │   └── Types.ts          # Interfaces globais (User, Product, etc.)
│   ├── App.css               # Estilos personalizados e animações neon
│   ├── App.tsx               # Componente Root (Rotas e Layout)
│   ├── index.css             # Configurações do Tailwind CSS 4.0
│   └── main.tsx              # Entrada principal do React/Vite
├── .gitignore                # Arquivos ignorados pelo controle de versão
├── eslint.config.js          # Regras de qualidade de código JavaScript/TS
├── index.html                # Estrutura base do documento HTML
├── package.json              # Metadados e dependências do projeto
├── package-lock.json         # Histórico detalhado de versões das libs
├── tsconfig.json             # Configuração principal do TypeScript
├── tsconfig.app.json         # Regras TS para o lado do cliente (App)
├── tsconfig.node.json        # Regras TS para o ambiente Vite/Node
└── vite.config.ts            # Configurações do Bundler Vite e Plugins