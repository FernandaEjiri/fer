document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. SELEÇÃO DOS ELEMENTOS DE ACESSIBILIDADE
    // ==========================================
    const btnModoEscuro = document.getElementById('btnModoEscuro');
    const btnAumentarFonte = document.getElementById('btnAumentarFonte');
    const btnDiminuirFonte = document.getElementById('btnDiminuirFonte');
    const btnLeituraVoz = document.getElementById('btnLeituraVoz');
    const body = document.body;
    const textoConteudo = document.getElementById('textoConteudo');

    // ==========================================
    // 2. MODO ESCURO GÓTICO (COM MEMÓRIA)
    // ==========================================
    if (btnModoEscuro) {
        if (localStorage.getItem('modoEscuroAtivo') === 'true') {
            body.classList.add('modo-escuro');
            btnModoEscuro.textContent = 'Modo Comum 🕯️';
        }

        btnModoEscuro.addEventListener('click', () => {
            body.classList.toggle('modo-escuro');
            const estaEscuro = body.classList.contains('modo-escuro');
            localStorage.setItem('modoEscuroAtivo', estaEscuro);
            btnModoEscuro.textContent = estaEscuro ? 'Modo Comum 🕯️' : 'Alternar Modo Gótico ⚰️';
        });
    }

    // ==========================================
    // 3. GERENCIADOR DE TAMANHO DE FONTE
    // ==========================================
    let tamanhoFonteAtual = 18;

    function atualizarTamanhoFonte() {
        if (!textoConteudo) return;
        textoConteudo.style.fontSize = `${tamanhoFonteAtual}px`;

        const elementosInternos = textoConteudo.querySelectorAll('p, h2, h3, strong, span, a');
        elementosInternos.forEach(elemento => {
            if (elemento.tagName === 'H2') {
                elemento.style.fontSize = `${tamanhoFonteAtual + 6}px`;
            } else if (elemento.tagName === 'H3') {
                elemento.style.fontSize = `${tamanhoFonteAtual + 3}px`;
            } else {
                elemento.style.fontSize = `${tamanhoFonteAtual}px`;
            }
        });
    }

    if (btnAumentarFonte) {
        btnAumentarFonte.addEventListener('click', () => {
            if (tamanhoFonteAtual < 28) {
                tamanhoFonteAtual += 2;
                atualizarTamanhoFonte();
            }
        });
    }

    if (btnDiminuirFonte) {
        btnDiminuirFonte.addEventListener('click', () => {
            if (tamanhoFonteAtual > 14) {
                tamanhoFonteAtual -= 2;
                atualizarTamanhoFonte();
            }
        });
    }

    // ==========================================
    // 4. SÍNTESE DE VOZ + PAUSA DO YOUTUBE
    // ==========================================
    let executandoLeitura = false;

    function pausarVideosYouTube() {
        const iframes = document.querySelectorAll('iframe[src*="youtube"]');
        iframes.forEach(iframe => {
            iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
        });
    }

    if (btnLeituraVoz && 'speechSynthesis' in window) {
        btnLeituraVoz.addEventListener('click', () => {
            if (executandoLeitura) {
                window.speechSynthesis.cancel();
                btnLeituraVoz.textContent = 'Ouvir Texto 🔊';
                executandoLeitura = false;
                return;
            }

            pausarVideosYouTube();
            const textoParaLer = textoConteudo ? textoConteudo.innerText : '';

            if (textoParaLer.trim() !== '') {
                const sinteseVoz = new SpeechSynthesisUtterance(textoParaLer);
                sinteseVoz.lang = 'pt-BR';
                sinteseVoz.rate = 0.9;

                sinteseVoz.onend = () => {
                    btnLeituraVoz.textContent = 'Ouvir Texto 🔊';
                    executandoLeitura = false;
                };

                window.speechSynthesis.speak(sinteseVoz);
                btnLeituraVoz.textContent = 'Parar Leitura ⏹️';
                executandoLeitura = true;
            }
        });
    }

    // ==========================================
    // 5. CONFIGURAÇÃO AUTOMÁTICA DO YOUTUBE
    // ==========================================
    const iframesYouTube = document.querySelectorAll('.video-responsivo iframe');
    iframesYouTube.forEach(iframe => {
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.setAttribute('loading', 'lazy');

        const src = iframe.getAttribute('src');
        if (src && src.includes('youtube') && !src.includes('enablejsapi=1')) {
            const separador = src.includes('?') ? '&' : '?';
            iframe.setAttribute('src', `${src}${separador}enablejsapi=1`);
        }
    });

    // ==========================================
    // 6. SISTEMA DE QUIZZES DINÂMICOS
    // ==========================================
    const perguntasContainer = document.getElementById('perguntasContainer');
    if (!perguntasContainer) return;

    const dadosQuizzes = {
        universo: {
            titulo: 'O Universo Sombrio de Wandinha 🕯️',
            descricao: 'Teste seus conhecimentos gerais sobre Nunca Mais. Erros básicos são imperdoáveis.',
            tipo: 'conhecimento',
            perguntas: [
                { p: '1. Qual é o nome da escola para excluídos frequentada por Wandinha Addams?', opcoes: { a: 'Academia Blackwood', b: 'Academia Nevermore (Nunca Mais)', c: 'Instituto Ravenwood', d: 'Colégio Salem' }, correta: 'b' },
                { p: '2. Qual instrumento musical Wandinha toca na sacada de seu dormitório?', opcoes: { a: 'Violino', b: 'Piano', c: 'Violoncelo', d: 'Harpa' }, correta: 'c' },
                { p: '3. Como se chama o monstro que aterroriza os arredores de Jericó na primeira temporada?', opcoes: { a: 'Hyde', b: 'Wendigo', c: 'Banshee', d: 'Gárgula' }, correta: 'a' },
                { p: '4. Qual é a espécie de excluída de Enid Sinclair, a colega de quarto de Wandinha?', opcoes: { a: 'Vampira', b: 'Sereia', c: 'Górgona', d: 'Lobisomem' }, correta: 'd' },
                { p: '5. Por que Wandinha foi expulsa de sua antiga escola antes de ir para Nevermore?', opcoes: { a: 'Incendiou o ginásio de esportes', b: 'Soltou piranhas na piscina do time de polo aquático', c: 'Envenenou o lanche do diretor', d: 'Soltou escorpiões no baile da escola' }, correta: 'b' },
                { p: '6. Qual o nome da sociedade secreta fundada por antigos alunos de Nevermore?', opcoes: { a: 'Corvos da Meia-Noite', b: 'Filhos da Lua', c: 'Beladona (Nightshade Society)', d: 'Ordem de Poe' }, correta: 'c' },
                { p: '7. Quem é o antepassado de Wandinha que aparece em suas visões e ajudou a fundar a cidade de Jericó?', opcoes: { a: 'Goody Addams', b: 'Hester Frump', c: 'Eudora Addams', d: 'Ophelia Frump' }, correta: 'a' }
            ]
        },
        poderes: {
            titulo: 'Personagens, Poderes e Segredos de Nevermore 🔮',
            descricao: 'Somente os mais observadores conhecem os segredos ocultos nos corredores da academia.',
            tipo: 'conhecimento',
            perguntas: [
                { p: '1. Qual é o poder psíquico herdado por Wandinha de sua mãe, Morticia?', opcoes: { a: 'Telecinese', b: 'Clarividência (visões do passado e futuro)', c: 'Leitura de mentes', d: 'Pirocinese' }, correta: 'b' },
                { p: '2. Qual espécie de excluído usa gorros para esconder serpentes vivas na cabeça?', opcoes: { a: 'Sereias', b: 'Psíquicos', c: 'Górgonas', d: 'Metamorfos' }, correta: 'c' },
                { p: '3. Como Bianca Barclay consegue manipular as pessoas quando não está usando seu colar especial?', opcoes: { a: 'Pelo contato visual direto', b: 'Através do canto da sereia', c: 'Tocando no ombro da pessoa', d: 'Sussurrando o nome verdadeiro dela' }, correta: 'b' },
                { p: '4. Qual é o nome do café onde Tyler Galpin trabalha em Jericó?', opcoes: { a: 'Catavento (Weathervane)', b: 'Lua Cheia', c: 'Corvo Negro', d: 'Expresso Sombrio' }, correta: 'a' },
                { p: '5. Qual habilidade artística Xavier Thorpe possui que ganha vida própria?', opcoes: { a: 'Esculturas de argila que se movem', b: 'Desenhos que saem do papel', c: 'Músicas que hipnotizam', d: 'Fotografias que revelam o futuro' }, correta: 'b' },
                { p: '6. Quem é o fiel companheiro decepado enviado por Gomez e Morticia para vigiar Wandinha?', opcoes: { a: 'Tropeço', b: 'Primo Coisa', c: 'Mãozinha', d: 'Feioso' }, correta: 'c' },
                { p: '7. Qual é o nome do peregrino fanático que fundou Jericó e odiava os excluídos?', opcoes: { a: 'Nathaniel Hawthorne', b: 'Joseph Crackstone', c: 'Garrett Gates', d: 'Ansel Gates' }, correta: 'b' }
            ]
        },
        cenas: {
            titulo: 'Detalhes, Frases e Cenas Icônicas 🎻',
            descricao: 'Atenção aos detalhes mórbidos. Cada pista conta.',
            tipo: 'conhecimento',
            perguntas: [
                { p: '1. Qual música toca na icônica cena da dança de Wandinha no baile Rave\'N?', opcoes: { a: 'Paint It Black – The Rolling Stones', b: 'Goo Goo Muck – The Cramps', c: 'Bela Lugosi\'s Dead – Bauhaus', d: 'Tainted Love – Soft Cell' }, correta: 'b' },
                { p: '2. Qual é o nome do escorpião de estimação que Wandinha tinha na infância?', opcoes: { a: 'Nero', b: 'Calígula', c: 'Brutus', d: 'Lúcifer' }, correta: 'a' },
                { p: '3. Como Wandinha chama seu romance policial que escreve em uma máquina de escrever?', opcoes: { a: 'A Morte Veste Preto', b: 'Viper de la Muerte', c: 'Crônicas da Escuridão', d: 'O Último Suspiro' }, correta: 'b' },
                { p: '4. Qual é o tema da competição anual de canoas de Nevermore, a Copa Poe?', opcoes: { a: 'Contos de Edgar Allan Poe', b: 'Criaturas da mitologia grega', c: 'Bruxas de Salem', d: 'Monstros clássicos do cinema' }, correta: 'a' },
                { p: '5. Qual é a alergia grave que Wandinha afirma ter?', opcoes: { a: 'Luz solar direta', b: 'Prata', c: 'Cor', d: 'Alho' }, correta: 'c' },
                { p: '6. Quem presenteia Wandinha com um celular no final da primeira temporada?', opcoes: { a: 'Enid Sinclair', b: 'Eugene Ottinger', c: 'Xavier Thorpe', d: 'Tio Chico' }, correta: 'c' },
                { p: '7. Qual o nome do apicultor de Nevermore que se torna grande amigo de Wandinha?', opcoes: { a: 'Ajax Petropolus', b: 'Eugene Ottinger', c: 'Kent', d: 'Rowan Laslow' }, correta: 'b' }
            ]
        },
        perfil: {
            titulo: 'Qual é o seu Perfil de Excluído em Nevermore? 🐺',
            descricao: 'Responda com sinceridade para descobrir a qual grupo você pertence.',
            tipo: 'personalidade',
            perguntas: [
                { p: '1. Como você prefere passar uma sexta-feira à noite?', opcoes: { a: 'Lendo um livro macabro ou escrevendo sozinho(a) no quarto.', b: 'Organizando uma festa temática colorida com todos os amigos.', c: 'Treinando alguma habilidade artística ou ouvindo música no fone.', d: 'Liderando algum projeto importante ou planejando os próximos passos da semana.' } },
                { p: '2. Qual seria o seu lugar favorito na Academia Nevermore?', opcoes: { a: 'A biblioteca secreta da Sociedade Beladona.', b: 'O pátio central, conversando e sabendo de todas as novidades.', c: 'O ateliê de artes ou o estúdio de música.', d: 'A sala de esgrima ou a estufa de plantas exóticas.' } },
                { p: '3. Quando alguém te irrita, qual é a sua reação imediata?', opcoes: { a: 'Faço um comentário sarcástico com a expressão totalmente neutra.', b: 'Desabafo com meus amigos e tento resolver na conversa.', c: 'Me afasto para o meu canto e transformo a raiva em algo criativo.', d: 'Encaro a pessoa de frente e mostro quem está no controle.' } },
                { p: '4. Escolha uma estética para o seu lado do dormitório:', opcoes: { a: 'Preto, cinza, vitrais góticos e zero cores.', b: 'Cores vibrantes, luzes de LED, pelúcias e pôsteres.', c: 'Minimalista, com cadernos de esboços, tintas ou instrumentos espalhados.', d: 'Sofisticado, organizado, com troféus e decoração impecável.' } },
                { p: '5. Em um trabalho em grupo, qual papel você assume?', opcoes: { a: 'Investigo os detalhes ocultos que ninguém mais percebeu.', b: 'Mantenho o grupo unido, animado e comunico as ideias.', c: 'Cuido de toda a parte visual, criativa e conceitual.', d: 'Assumo a liderança, divido as tarefas e garanto a nota máxima.' } },
                { p: '6. Qual animal ou criatura mais representa você?', opcoes: { a: 'Um corvo ou um escorpião.', b: 'Um lobo leal à sua alcateia.', c: 'Uma coruja noturna e observadora.', d: 'Uma serpente estratégica ou uma sereia magnética.' } },
                { p: '7. Qual é o seu maior ponto fraco?', opcoes: { a: 'Dificuldade em confiar nas pessoas e demonstrar sentimentos.', b: 'Me importar demais com o que os outros pensam de mim.', c: 'Me isolar demais nos meus próprios pensamentos.', d: 'Ser perfeccionista e competitivo(a) ao extremo.' } }
            ],
            perfis: {
                a: '<strong>Psíquico(a) (Estilo Wandinha Addams):</strong> Você é observador(a), independente, dono(a) de um humor ácido impecável e prefere a própria companhia a conversas superficiais. Enxerga além das aparências e não tem medo de encarar mistérios sombrios sozinho(a).',
                b: '<strong>Lobisomem (Estilo Enid Sinclair):</strong> Lealdade é a sua marca registrada. Você tem uma energia contagiante, valoriza profundamente suas amizades e está sempre pronto(a) para defender quem ama com unhas e dentes quando a situação exige.',
                c: '<strong>Artista Visionário(a) / Metamorfo(a) (Estilo Xavier Thorpe):</strong> Sensível, introspectivo(a) e profundamente criativo(a). Você processa o mundo através da arte e da intuição, carregando um lado misterioso que poucas pessoas realmente chegam a conhecer.',
                d: '<strong>Sereia / Górgona Estrategista (Estilo Bianca Barclay):</strong> Carismático(a), ambicioso(a) e naturalmente magnético(a). Você sabe exatamente como conquistar seus objetivos, lidera com confiança e impõe respeito por onde passa, mesmo escondendo suas próprias vulnerabilidades.'
            }
        }
    };

    const params = new URLSearchParams(window.location.search);
    const quizId = params.get('quiz') || 'universo';
    const quizAtual = dadosQuizzes[quizId] || dadosQuizzes.universo;

    // Destaca o link ativo na barra horizontal
    const linkAtivo = document.querySelector(`.barra-quizzes-horizontal a[href*="quiz=${quizId}"]`);
    if (linkAtivo) {
        linkAtivo.style.backgroundColor = '#4a2c6b';
        linkAtivo.style.borderColor = '#b589e0';
        linkAtivo.style.color = '#ffffff';
    }

    document.getElementById('tituloQuizAtual').textContent = quizAtual.titulo;
    document.getElementById('descricaoQuizAtual').textContent = quizAtual.descricao;

    const btnFinalizar = document.getElementById('btnFinalizarQuiz');
    const resultadoDiv = document.getElementById('resultadoQuiz');
    btnFinalizar.style.display = 'inline-block';

    quizAtual.perguntas.forEach((item, index) => {
        const divPergunta = document.createElement('div');
        divPergunta.className = 'pergunta-quiz';

        let htmlOpcoes = `<p><strong>${item.p}</strong></p>`;
        for (const [letra, texto] of Object.entries(item.opcoes)) {
            htmlOpcoes += `
                <label>
                    <input type="radio" name="q${index}" value="${letra}">
                    ${letra}) ${texto}
                </label><br>
            `;
        }
        divPergunta.innerHTML = htmlOpcoes;
        perguntasContainer.appendChild(divPergunta);
    });

    btnFinalizar.addEventListener('click', () => {
        const totalPerguntas = quizAtual.perguntas.length;
        const respostas = [];

        for (let i = 0; i < totalPerguntas; i++) {
            const selecionada = document.querySelector(`input[name="q${i}"]:checked`);
            if (!selecionada) {
                alert(`Responda a pergunta ${i + 1} antes de continuar. Não tolero tarefas incompletas.`);
                return;
            }
            respostas.push(selecionada.value);
        }

        resultadoDiv.style.display = 'block';

        if (quizAtual.tipo === 'conhecimento') {
            let acertos = 0;
            quizAtual.perguntas.forEach((item, index) => {
                if (respostas[index] === item.correta) acertos++;
            });

            let veredito = '';
            if (acertos === totalPerguntas) {
                veredito = 'Impressionante. Você sobreviveria em Nunca Mais sem precisar da minha ajuda.';
            } else if (acertos >= 4) {
                veredito = 'Aceitável. Você conhece o básico, mas ainda seria presa fácil para um Hyde.';
            } else {
                veredito = 'Decepcionante. Recomendo que volte para uma escola comum e colorida.';
            }

            resultadoDiv.innerHTML = `
                <h3>Resultado: ${acertos} de ${totalPerguntas} acertos ⚰️</h3>
                <p>${veredito}</p>
            `;
        } else {
            const contagem = { a: 0, b: 0, c: 0, d: 0 };
            respostas.forEach(letra => contagem[letra]++);

            const letraVencedora = Object.keys(contagem).reduce((a, b) => contagem[a] >= contagem[b] ? a : b);

            resultadoDiv.innerHTML = `
                <h3>Seu Perfil de Excluído 🐺</h3>
                <p>${quizAtual.perfis[letraVencedora]}</p>
            `;
        }

        resultadoDiv.scrollIntoView({ behavior: 'smooth' });
    });
});