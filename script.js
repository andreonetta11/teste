// ==========================================================================
// ARQUIVO DE LÓGICA (JAVASCRIPT)
// Dica para ensinar: O JS controla as ações, interações e dinamismo do site.
// ==========================================================================

// 1. Criamos uma lista (Array) cheia de ideias de projetos para o site sortear
const ideiasProjetos = [
    "📝 Uma Lista de Tarefas (To-Do List) onde cada tarefa concluída dá XP de RPG para o usuário.",
    "⏱️ Um Cronômetro Pomodoro que muda o fundo da tela para uma cor relaxante nas pausas.",
    "💵 Um Conversor de Moedas simples focado em moedas de jogos (Ex: Ouro de World of Warcraft para Reais).",
    "📱 Um catálogo digital simples para organizar uma coleção pessoal de jogos, mangás ou filmes.",
    "🧼 Um sistema de agendamento fictício para uma Assistência Técnica de computadores e smartphones.",
    "🎲 Um rolar de dados de RPG completo, com animação e histórico dos números que já saíram.",
    "🎵 Um reprodutor de sons ambientes para concentração (Som de chuva, cafeteria, teclado mecânico)."
];

// 2. Mapeamos os elementos do HTML que nós precisamos manipular usando o ID deles
const elementoTextoIdeia = document.getElementById("texto-ideia");
const botaoGerar = document.getElementById("btn-gerar");

// 3. Criamos a função que faz o sorteio acontecer
function sortearNovaIdeia() {
    
    // Math.random() gera um número quebrado entre 0 e 1 (ex: 0.457)
    // Multiplicamos pelo tamanho da lista e usamos Math.floor() para arredondar para baixo.
    // Assim, conseguimos uma posição válida na nossa lista (0, 1, 2, 3...)
    const indiceAleatorio = Math.floor(Math.random() * ideiasProjetos.length);
    
    // Pegamos a ideia correspondente àquela posição sorteada
    const ideiaSorteada = ideiasProjetos[indiceAleatorio];
    
    // Atualizamos o texto dentro do nosso HTML com a ideia sorteada!
    elementoTextoIdeia.textContent = ideiaSorteada;
}

// 4. Adicionamos um 'ouvinte de evento' (Event Listener) no botão.
// Quando o botão for clicado ('click'), ele vai executar a nossa função de sorteio!
botaoGerar.addEventListener("click", sortearNovaIdeia);