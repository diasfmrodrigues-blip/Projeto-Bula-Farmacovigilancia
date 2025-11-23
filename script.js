const cardContainer = document.querySelector('.class-container');
const inputBusca = document.querySelector('#input-busca');
let dadosMedicamentos = [];

async function iniciarBuscar() {
    // Carrega os dados do JSON apenas na primeira vez que a função é chamada
    if (dadosMedicamentos.length === 0) {
        try {
            cardContainer.innerHTML = '<p>Carregando medicamentos...</p>'; // Mostra a mensagem de carregamento
            const resposta = await fetch('bula.json');
            if (!resposta.ok) {
                throw new Error('Erro ao carregar o arquivo de dados.');
            }
            const dadosJson = await resposta.json();
            dadosMedicamentos = dadosJson.medicamentos; // Acessa o array de medicamentos
        } catch (error) {
            console.error(error);
            cardContainer.innerHTML = '<p>Ocorreu um erro ao buscar os dados. Tente novamente.</p>';
            return;
        }
    }
 
    const termoBusca = inputBusca.value.toLowerCase();
    const resultados = dadosMedicamentos.filter(medicamento =>
        medicamento.nome.toLowerCase().includes(termoBusca) ||
        medicamento.apresentacao.toLowerCase().includes(termoBusca)
    );
 
    renderizarCards(resultados);
}
 
function renderizarCards(items) {
    cardContainer.innerHTML = ''; // Limpa o container antes de adicionar novos cards
 
    if (items.length === 0) {
        cardContainer.innerHTML = '<p>Nenhum resultado encontrado.</p>';
        return;
    }
 
    items.forEach((medicamento, index) => {
        const article = document.createElement('article');
        article.classList.add('card');
        // Adiciona um atraso escalonado para a animação de entrada
        article.style.animationDelay = `${index * 100}ms`;

        // Verifica se há descrição para criar o conteúdo expansível
        const hasDescription = !!medicamento.descricao;
        const description = medicamento.descricao || 'Descrição não disponível.';

        article.innerHTML = `
            <div class="card-content">
                <div class="card-header">
                    <i class="${medicamento.icone_classe || 'fas fa-pills'}"></i>
                    <h2>${medicamento.nome}</h2>
                </div>
                <p>${medicamento.apresentacao}</p>
                <div class="card-expandable">
                    <p class="description">${description}</p>
                    <a href="${medicamento.bula_url}" target="_blank" class="bula-link">Ver Bula</a>
                </div>
            </div>
        `;

        // Adiciona o evento de clique para expandir, mas apenas se houver descrição
        if (hasDescription) {
            article.addEventListener('click', (e) => {
                // Impede que o card expanda/retraia se o clique for no link da bula
                if (e.target.tagName.toLowerCase() !== 'a') {
                    article.classList.toggle('expanded');
                }
            });
        }

        cardContainer.appendChild(article);
    });
}
