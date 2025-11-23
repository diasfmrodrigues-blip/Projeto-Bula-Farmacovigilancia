document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');

    // --- Elementos para o histórico clínico ---
    const possuiDoencaRadios = document.querySelectorAll('input[name="possui-doenca"]');
    const doencasContainer = document.getElementById('doencas-container');
    const doencasList = document.getElementById('doencas-list');
    const addDoencaBtn = document.getElementById('add-doenca-btn');

    const usaOutrosMedsRadios = document.querySelectorAll('input[name="usa-outros-meds"]');
    const outrosMedsContainer = document.getElementById('outros-medicamentos-container');
    const outrosMedsList = document.getElementById('outros-medicamentos-list');
    const addOutroMedBtn = document.getElementById('add-outro-med-btn');

    // --- Elementos para Eventos Adversos (EA) ---
    const recuperouRadios = document.querySelectorAll('input[name="ea-recuperou"]');
    const recuperacaoDataContainer = document.getElementById('recuperacao-data-container');
    const tratadosRadios = document.querySelectorAll('input[name="ea-tratados"]');
    const tratamentoInfoContainer = document.getElementById('tratamento-info-container');
    const outrosEaRadios = document.querySelectorAll('input[name="outros-ea"]');
    const outrosEventosAdicionaisContainer = document.getElementById('outros-eventos-adicionais-container');
    const outrosEventosList = document.getElementById('outros-eventos-list');
    const addOutroEventoBtn = document.getElementById('add-outro-evento-btn');

    // --- Elementos para Forma de Contato ---
    const autorizaContatoRadios = document.querySelectorAll('input[name="autoriza-contato"]');
    const preferenciaContatoContainer = document.getElementById('preferencia-contato-container');


    // --- Funções para adicionar entradas dinâmicas ---
    function addDoencaEntry() {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'dynamic-entry';
        entryDiv.innerHTML = `
            <button type="button" class="remove-btn" title="Remover">&times;</button>
            <label>Nome da doença:</label>
            <input type="text" name="doenca-nome[]">
            <label>Data do diagnóstico:</label>
            <input type="date" name="doenca-data[]">
        `;
        doencasList.appendChild(entryDiv);
    }

    function addOutroMedEntry() {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'dynamic-entry';
        entryDiv.innerHTML = `
            <button type="button" class="remove-btn" title="Remover">&times;</button>
            <label>Medicamento:</label>
            <input type="text" name="outro-med-nome[]">
            <label>Indicação:</label>
            <input type="text" name="outro-med-indicacao[]">
            <label>Data de Início:</label>
            <input type="date" name="outro-med-inicio[]">
            <label>Data de término:</label>
            <input type="date" name="outro-med-termino[]">
            <label>Dose diária:</label>
            <input type="text" name="outro-med-dose[]">
        `;
        outrosMedsList.appendChild(entryDiv);
    }

    function addOutroEventoEntry() {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'dynamic-entry';
        // Usando um índice único para nomes de botões de rádio para evitar conflitos
        const entryIndex = Date.now();
        entryDiv.innerHTML = `
            <button type="button" class="remove-btn" title="Remover">&times;</button>
            <label>Evento Adverso:</label>
            <input type="text" name="outro-ea-descricao[]">
            <label>Data de Início:</label>
            <input type="date" name="outro-ea-inicio[]">

            <fieldset>
                <legend>O evento já terminou?</legend>
                <div>
                    <input type="radio" id="outro-ea-terminou-sim-${entryIndex}" name="outro-ea-terminou-${entryIndex}" value="sim" class="outro-ea-terminou-radio">
                    <label for="outro-ea-terminou-sim-${entryIndex}">Sim</label>
                </div>
                <div>
                    <input type="radio" id="outro-ea-terminou-nao-${entryIndex}" name="outro-ea-terminou-${entryIndex}" value="nao" class="outro-ea-terminou-radio" checked>
                    <label for="outro-ea-terminou-nao-${entryIndex}">Não</label>
                </div>
            </fieldset>
            <div class="outro-ea-termino-container hidden-section">
                <label>Data de Término:</label>
                <input type="date" name="outro-ea-termino[]">
            </div>

            <fieldset>
                <legend>O evento foi tratado?</legend>
                <div>
                    <input type="radio" id="outro-ea-tratado-sim-${entryIndex}" name="outro-ea-tratado-${entryIndex}" value="sim" class="outro-ea-tratado-radio">
                    <label for="outro-ea-tratado-sim-${entryIndex}">Sim</label>
                </div>
                <div>
                    <input type="radio" id="outro-ea-tratado-nao-${entryIndex}" name="outro-ea-tratado-${entryIndex}" value="nao" class="outro-ea-tratado-radio" checked>
                    <label for="outro-ea-tratado-nao-${entryIndex}">Não</label>
                </div>
            </fieldset>
            <div class="outro-ea-tratamento-container hidden-section">
                <label>Qual o tratamento?</label>
                <textarea name="outro-ea-tratamento[]" rows="2"></textarea>
            </div>
        `;
        outrosEventosList.appendChild(entryDiv);
    }

    // --- Lógica para mostrar/esconder seções condicionais ---
    possuiDoencaRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'sim' && radio.checked) {
                doencasContainer.style.display = 'flex';
                if (doencasList.children.length === 0) {
                    addDoencaEntry();
                }
            } else {
                doencasContainer.style.display = 'none';
                doencasList.innerHTML = '';
            }
        });
    });

    usaOutrosMedsRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'sim' && radio.checked) {
                outrosMedsContainer.style.display = 'flex';
                if (outrosMedsList.children.length === 0) {
                    addOutroMedEntry();
                }
            } else {
                outrosMedsContainer.style.display = 'none';
                outrosMedsList.innerHTML = '';
            }
        });
    });

    recuperouRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            recuperacaoDataContainer.style.display = (radio.value === 'sim' && radio.checked) ? 'flex' : 'none';
        });
    });

    tratadosRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            tratamentoInfoContainer.style.display = (radio.value === 'sim' && radio.checked) ? 'flex' : 'none';
        });
    });

    outrosEaRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'sim' && radio.checked) {
                outrosEventosAdicionaisContainer.style.display = 'flex';
                if (outrosEventosList.children.length === 0) {
                    addOutroEventoEntry();
                }
            } else {
                outrosEventosAdicionaisContainer.style.display = 'none';
                outrosEventosList.innerHTML = '';
            }
        });
    });

    autorizaContatoRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            preferenciaContatoContainer.style.display = (radio.value === 'sim' && radio.checked) ? 'flex' : 'none';
        });
    });

    // --- Lógica para adicionar mais entradas ---
    addDoencaBtn.addEventListener('click', addDoencaEntry);
    addOutroMedBtn.addEventListener('click', addOutroMedEntry);
    addOutroEventoBtn.addEventListener('click', addOutroEventoEntry);

    // --- Lógica para remover entradas (delegação de evento) ---
    form.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-btn')) {
            e.target.closest('.dynamic-entry').remove();
        }
        // Lógica para campos condicionais aninhados em entradas dinâmicas
        if (e.target.classList.contains('outro-ea-terminou-radio')) {
            const container = e.target.closest('.dynamic-entry').querySelector('.outro-ea-termino-container');
            if (container) {
                container.style.display = (e.target.value === 'sim' && e.target.checked) ? 'flex' : 'none';
            }
        }
        if (e.target.classList.contains('outro-ea-tratado-radio')) {
            const container = e.target.closest('.dynamic-entry').querySelector('.outro-ea-tratamento-container');
            if (container) {
                container.style.display = (e.target.value === 'sim' && e.target.checked) ? 'flex' : 'none';
            }
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // --- Coleta de dados dinâmicos ---
        const historicoDoencas = Array.from(document.querySelectorAll('#doencas-list .dynamic-entry')).map(entry => ({
            nome: entry.querySelector('input[name="doenca-nome[]"]').value,
            dataDiagnostico: entry.querySelector('input[name="doenca-data[]"]').value
        })).filter(d => d.nome);

        const outrosMedicamentos = Array.from(document.querySelectorAll('#outros-medicamentos-list .dynamic-entry')).map(entry => ({
            medicamento: entry.querySelector('input[name="outro-med-nome[]"]').value,
            indicacao: entry.querySelector('input[name="outro-med-indicacao[]"]').value,
            dataInicio: entry.querySelector('input[name="outro-med-inicio[]"]').value,
            dataTermino: entry.querySelector('input[name="outro-med-termino[]"]').value,
            doseDiaria: entry.querySelector('input[name="outro-med-dose[]"]').value
        })).filter(m => m.medicamento);

        const outrosEventosAdversos = Array.from(document.querySelectorAll('#outros-eventos-list .dynamic-entry')).map(entry => ({
            descricao: entry.querySelector('input[name="outro-ea-descricao[]"]').value,
            dataInicio: entry.querySelector('input[name="outro-ea-inicio[]"]').value,
            terminou: entry.querySelector('.outro-ea-terminou-radio:checked')?.value,
            dataTermino: entry.querySelector('input[name="outro-ea-termino[]"]').value,
            foiTratado: entry.querySelector('.outro-ea-tratado-radio:checked')?.value,
            tratamento: entry.querySelector('textarea[name="outro-ea-tratamento[]"]').value
        })).filter(e => e.descricao);

        // Coleta os dados do formulário
        const dados = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            logradouro: document.getElementById('logradouro').value,
            profissionalSaude: document.querySelector('input[name="profissional-saude"]:checked')?.value,
            instituicaoSaude: document.querySelector('input[name="instituicao-saude"]:checked')?.value,
            paciente: {
                nome: document.getElementById('paciente-nome').value,
                sexo: document.querySelector('input[name="sexo"]:checked')?.value,
                peso: document.getElementById('paciente-peso').value,
                nascimento: document.getElementById('paciente-nascimento').value,
                altura: document.getElementById('paciente-altura').value
            },
            produto: {
                apresentacao: document.getElementById('produto-apresentacao').value,
                lote: document.getElementById('produto-lote').value,
                motivoUso: document.getElementById('produto-motivo').value,
                viaAdministracao: document.getElementById('produto-via').value,
                modoUso: document.getElementById('produto-uso').value,
                inicioTratamento: document.getElementById('produto-inicio').value,
                terminoTratamento: document.getElementById('produto-termino').value
            },
            historicoClinico: {
                possuiDoenca: document.querySelector('input[name="possui-doenca"]:checked')?.value,
                doencas: historicoDoencas,
                usaOutrosMedicamentos: document.querySelector('input[name="usa-outros-meds"]:checked')?.value,
                outrosMedicamentos: outrosMedicamentos
            },
            eventosAdversos: {
                historico: document.getElementById('ea-historico').value,
                eventos: document.getElementById('ea-eventos').value,
                causa: document.getElementById('ea-causa').value,
                dataInicio: document.getElementById('ea-data-inicio').value,
                recuperou: document.querySelector('input[name="ea-recuperou"]:checked')?.value,
                dataRecuperacao: document.getElementById('ea-data-recuperacao').value,
                foramTratados: document.querySelector('input[name="ea-tratados"]:checked')?.value,
                tratamentoInfo: document.getElementById('ea-tratamento-info').value,
                apresentouOutros: document.querySelector('input[name="outros-ea"]:checked')?.value,
                outrosEventos: outrosEventosAdversos,
                suspendeuUso: document.querySelector('input[name="suspendeu-uso"]:checked')?.value
            },
            formaDeContato: {
                autoriza: document.querySelector('input[name="autoriza-contato"]:checked')?.value,
                preferencia: document.getElementById('preferencia-contato').value
            }
        };

        console.log("Dados do formulário:", dados);

        alert('Dados enviados com sucesso! \nObrigado pelo seu contato.');

        form.reset();

        // Reseta e esconde as seções dinâmicas
        doencasContainer.style.display = 'none';
        doencasList.innerHTML = '';
        outrosMedsContainer.style.display = 'none';
        outrosMedsList.innerHTML = '';
        recuperacaoDataContainer.style.display = 'none';
        tratamentoInfoContainer.style.display = 'none';
        outrosEventosAdicionaisContainer.style.display = 'none';
        outrosEventosList.innerHTML = '';
        preferenciaContatoContainer.style.display = 'none';
    });
});