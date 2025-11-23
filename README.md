# Bula Digital

Bula Digital é um projeto de front-end que simula uma plataforma para consulta de informações sobre medicamentos e um formulário detalhado para relatos de farmacovigilância. O projeto foi desenvolvido utilizando HTML, CSS e JavaScript puros, com foco em interatividade, manipulação do DOM e design responsivo.

![Screenshot da Página Principal](https://github.com/diasfmrodrigues-blip/Projeto-Bula-Farmacovigilancia.git)

## ✨ Funcionalidades

O projeto é dividido em duas páginas principais:

### 1. Página Principal (Busca de Medicamentos)
- **Busca Dinâmica:** Permite ao usuário buscar medicamentos por nome ou apresentação.
- **Carregamento Assíncrono:** Os dados dos medicamentos são carregados de forma assíncrona a partir de um arquivo local `bula.json`.
- **Exibição em Cards:** Os resultados da busca são exibidos em cards interativos e visualmente agradáveis.
- **Animações e Transições:** Efeitos de `fadeIn` para os cards e transições suaves no `hover` para uma melhor experiência do usuário.
- **Conteúdo Expansível:** Ao clicar em um card, uma seção com a descrição do medicamento e um link para a bula completa é revelada.

### 2. Página de Contato (Formulário de Farmacovigilância)
- **Formulário Multi-seção:** Um formulário extenso e bem estruturado para coletar informações detalhadas, dividido em:
  - Dados do Notificador
  - Dados do Paciente
  - Dados do Produto (medicamento em questão)
  - Histórico Clínico do Paciente
  - Descrição dos Eventos Adversos (EA)
  - Autorização para Contato
- **Lógica Condicional:** Diversas seções do formulário aparecem ou desaparecem com base nas respostas do usuário (ex: campos para doenças preexistentes ou detalhes de tratamento só aparecem se o usuário selecionar "Sim").
- **Campos Dinâmicos:** O usuário pode adicionar e remover múltiplos registros de:
  - Doenças preexistentes
  - Outros medicamentos em uso
  - Outros eventos adversos
- **Coleta de Dados Estruturada:** Ao submeter o formulário, todos os dados, incluindo os campos dinâmicos, são coletados e organizados em um único objeto JavaScript, exibido no console.

## 🚀 Tecnologias Utilizadas

- **HTML5:** Para a estrutura semântica do conteúdo.
- **CSS3:** Para estilização, layout com Flexbox, animações e design responsivo.
- **JavaScript (ES6+):** Para toda a interatividade, manipulação do DOM, lógica condicional do formulário e requisições assíncronas (`fetch`).

## 📂 Estrutura do Projeto

```
/
├── index.html          # Página principal de busca
├── contact.html        # Página com o formulário de contato/relato
├── style.css           # Folha de estilos compartilhada
├── script.js           # Lógica da página de busca (index.html)
├── contact.js          # Lógica do formulário (contact.html)
├── bula.json           # Banco de dados local com as informações dos medicamentos
└── README.md           # Descrição do projeto e como usá-lo
```

## ⚙️ Como Executar

Para executar o projeto localmente e garantir que a busca de medicamentos funcione (devido ao uso de `fetch` para carregar dados locais), é recomendado usar um servidor web simples.

1.  Clone este repositório:
    ```bash
    git clone https://github.com/diasfmrodrigues-blip/Projeto-Bula-Farmacovigilancia.git
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd Projeto-Bula-Farmacovigilancia
    ```
3.  Inicie um servidor local. Se você usa o Visual Studio Code, a maneira mais fácil é com a extensão Live Server.
    - Clique com o botão direito no arquivo `index.html` e escolha "Open with Live Server".
    - Alternativamente, se você tiver o Node.js instalado, pode executar o seguinte comando no terminal:
      ```bash
      npx serve
      ```
4.  Abra o projeto em seu navegador no endereço fornecido pelo servidor (ex: `http://localhost:5500` ou `http://localhost:3000`).

## 🛠️ Detalhes da Implementação

### `script.js` (Página de Busca)

Este script gerencia a página principal. Ele utiliza `fetch` com `async/await` para carregar os dados do `bula.json` de forma assíncrona. A função de busca filtra o array de medicamentos com base no termo digitado pelo usuário e chama a função `renderizarCards` para criar dinamicamente os elementos HTML no DOM. A interatividade de expandir/recolher dos cards é adicionada via `addEventListener`.

### `contact.js` (Formulário Dinâmico)

Este é o cérebro por trás do complexo formulário de contato.

- **Seletores e Eventos:** Utiliza `querySelectorAll` para capturar grupos de botões de rádio e adiciona `eventListener`s de `change` para monitorar as seleções do usuário.
- **Exibição Condicional:** Quando o usuário seleciona "Sim" em perguntas específicas, o script altera a propriedade `style.display` dos contêineres correspondentes para mostrá-los.
- **Criação Dinâmica de Elementos:** Funções como `addDoencaEntry`, `addOutroMedEntry` e `addOutroEventoEntry` criam novos fragmentos de HTML (usando template literals) e os anexam ao DOM. Isso permite que o usuário adicione quantos registros forem necessários.
- **Delegação de Eventos:** Para que o botão de remover (`.remove-btn`) funcione em qualquer entrada adicionada dinamicamente, foi utilizada a técnica de delegação de eventos. Um único `eventListener` é adicionado ao formulário principal, que verifica se o elemento clicado foi um botão de remoção.
- **Coleta de Dados:** No evento `submit`, o script percorre todos os campos (incluindo os dinâmicos) para coletar seus valores e os estrutura em um único objeto `dados`, que é então logado no console.

### `style.css` (Estilização)

Responsável por toda a aparência visual do projeto.

- **Layout:** Utiliza **Flexbox** para o layout do cabeçalho, rodapé e para o alinhamento dos itens nos cards e no formulário.
- **Design Responsivo:** Uma **Media Query** (`@media (max-width: 768px)`) ajusta o layout do cabeçalho para uma visualização otimizada em dispositivos móveis.
- **UX (Experiência do Usuário):** Animações (`@keyframes fadeIn`) e transições (`transition`) são usadas para criar uma experiência de usuário mais fluida e agradável, tanto na exibição dos cards quanto nas interações com botões.

## 👨‍💻 Autor

**Filipe Dias**

- Github: @diasfmrodrigues-blip

## 📄 Licença

Este projeto está sob a licença MIT.