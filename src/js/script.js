const poster_image = document.getElementById("poster_image");
const title_anime = document.getElementById("title_anime");
const original_title = document.getElementById("original_title");
const synopsis = document.getElementById("synopsis");
const container = document.getElementById("container");

async function buscarAnime() {
    try {
        const res = await fetch("https://kitsu.io/api/edge/anime/207");
        const dados = await res.json();

        title_anime.innerText = dados.data.attributes.canonicalTitle;
        poster_image.src = dados.data.attributes.posterImage.original;
        original_title.innerText = `Título original: ${dados.data.attributes.titles.ja_jp || dados.data.attributes.canonicalTitle}`;
        synopsis.innerText = dados.data.attributes.synopsis;

        const resArrayPersonagens = await fetch(dados.data.relationships.characters.links.related);
        const arrayPersonagens = await resArrayPersonagens.json();

        // Pega os 8 primeiros relacionamentos de personagem (ajuste o número se quiser mais ou menos)
        const selecaoPersonagens = arrayPersonagens.data.slice(0, 8);

        // Busca os detalhes de cada personagem em paralelo
        const detalhesPersonagens = await Promise.all(
            selecaoPersonagens.map(async (item) => {
                const resPersonagem = await fetch(item.relationships.character.links.related);
                const jsonPersonagem = await resPersonagem.json();
                return jsonPersonagem.data;
            })
        );

        // Limpa o container antes de adicionar os cards
        container.innerHTML = "";

        // Cria um card para cada personagem
        detalhesPersonagens.forEach((personagem) => {
            const nome = personagem.attributes.name;
            const imagem =
                personagem.attributes.image?.original ||
                "./src/assets/image/Carta_Clow.png";

            const card = document.createElement("div");
            card.className = "card_characters";
            card.innerHTML = `
                <img class="character_img" src="${imagem}" alt="${nome}">
                <h3 class="character_name">${nome}</h3>
            `;

            container.appendChild(card);
        });
    } catch (erro) {
        console.error("Erro ao buscar dados da API:", erro);
    }
}

buscarAnime();