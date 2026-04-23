const botao = document.getElementById('btn-gerar');
const imagem = document.getElementById('anime-img');
const titulo = document.getElementById('anime-titulo');
const descricao = document.getElementById('anime-desc');


async function traduzirParaPortugues(texto) {
    if (!texto) return "Sem descrição disponível.";
    
    
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt-BR`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data.responseData.translatedText;
    } catch (error) {
        return texto; 
    }
}

async function carregarAnime() {
    titulo.innerText = "Carregando...";
    descricao.innerText = "Traduzindo descrição...";

    try {
        const response = await fetch('https://api.jikan.moe/v4/random/anime');
        const json = await response.json();
        const anime = json.data;

       
        const sinopseIngles = anime.synopsis || "No description available.";
        
        
        const sinopsePortugues = await traduzirParaPortugues(sinopseIngles.substring(0, 500));

        
        imagem.src = anime.images.jpg.large_image_url;
        titulo.innerText = anime.title;
        descricao.innerText = sinopsePortugues;

    } catch (error) {
        titulo.innerText = "Erro!";
        descricao.innerText = "Ocorreu um problema ao carregar os dados.";
    }
}

botao.addEventListener('click', carregarAnime);