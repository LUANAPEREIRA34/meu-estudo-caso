Estrutura do Repositório
/meu-estudo-caso
├── web/        → Aplicação Web (React + Vite)
└── mobile/     → Aplicação Mobile (React Native + Expo)

Aplicação Web (React + Vite)
🚀 Tecnologias utilizadas
•	React
•	Vite
•	React Router DOM
🧱 Estrutura de pastas
web/
├── src/
│   ├── components/
│   │   └── ProductCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── ProductDetails.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css


Instruções de instalação e execução
# entrar na pasta web
cd web

# instalar dependências
npm install

# rodar o projeto
npm run dev
Abra no navegador:
👉 http://localhost:5173

Rotas implementadas
Rota	Descrição
/	Página inicial — exibe a lista de produtos
/product/:id	Página de detalhes de um produto específico
Exemplo de navegação:
A partir da lista de produtos (página inicial), ao clicar em um produto, o usuário é redirecionado para /product/1, /product/2, etc., onde são exibidas as informações detalhadas do produto selecionado.

 Aplicação Mobile (React Native + Expo)
🚀 Tecnologias utilizadas
•	React Native
•	Expo
•	React Navigation
🧱 Estrutura de pastas
mobile/
├── components/
│   └── ProductButton.js
├── screens/
│   ├── Home.js
│   └── Details.js
└── App.js
💻 Instruções de instalação e execução
# entrar na pasta mobile
cd mobile

# instalar dependências
npm install

# instalar pacotes de navegação
npm install @react-navigation/native
npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated
npm install @react-navigation/native-stack

# iniciar o projeto
npx expo start
📲 Como visualizar
•	No celular: Baixe o app Expo Go (Android/iOS), escaneie o QR Code mostrado no terminal.
•	No navegador: Pressione a tecla w após rodar npx expo start.

🧭 Rotas implementadas
Tela	Descrição
Home	Tela inicial — lista de produtos com botões
Details	Tela que exibe os detalhes do produto selecionado
Exemplo de navegação:
Na tela “Home”, o usuário toca em um produto → navega para a tela “Details”, que mostra nome, preço e descrição do item.

🧪 Passos para rodar o projeto completo
# Clonar o repositório
git clone https://github.com/LUANAPEREIRA34/meu-estudo-caso.git

# Acessar o diretório principal
cd meu-estudo-caso
▶️ Rodar a versão Web
cd web
npm install
npm run dev
📱 Rodar a versão Mobile
cd mobile
npm install
npx expo start

👩💻 Principais aprendizados
•	Estruturação de projetos modernos com React e React Native
•	Implementação de rotas de navegação em aplicações web e mobile
•	Organização de código em componentes e telas
•	Uso das ferramentas Vite e Expo
•	Execução e teste local de múltiplos ambientes de desenvolvimento
🙌 Créditos e autoria
Autora: Luana Maciel Pereira
💡 Atividade prática desenvolvida para consolidar o uso de rotas em aplicações Web e Mobile utilizando React e React Native.
