const poster_image = document.getElementById("poster_image");
const title_anime = document.getElementById("title_anime");
const original_title = document.getElementById("original_title");
const synopsis = document.getElementById("synopsis");
const container = document.getElementById("container");

const anime_ID = document.getElementById("anime_ID");

const btn_prev = document.getElementById("btn_prev");
const btn_next = document.getElementById("btn_next");

const input_search = document.getElementById("input_search");
const btn_search = document.getElementById("btn_search");

let animeID = 1;

async function buscarAnime(animes) {
    try {
        const res = await fetch(`https://kitsu.io/api/edge/anime/${animes}`);
        const dados = await res.json();

        title_anime.innerText = dados.data.attributes.canonicalTitle;

        const imagemAnime =
            dados.data.attributes.posterImage?.original ||
            "src/assets/image/SakuraCardCaptors.png";

        poster_image.onerror = () => {
            poster_image.onerror = null;
            poster_image.src = "src/assets/image/SakuraCardCaptors.png";
        }

        poster_image.src = imagemAnime;
        poster_image.alt = dados.data.attributes.canonicalTitle;

        original_title.innerText = `Título original:
            ${dados.data.attributes.titles.ja_jp ||
            dados.data.attributes.canonicalTitle}`;

        console.log(dados.data.id)

        anime_ID.innerText = `ID: ${dados.data.id}`;

        synopsis.innerText = dados.data.attributes.synopsis;

        let url = dados.data.relationships.characters.links.related;

        const todosPersonagens = [];

        while (url) {

            const resArrayPersonagens = await fetch(url);

            if (!resArrayPersonagens.ok) {
                throw new Error("Erro em buscar personagens.");
            }

            const arrayPersonagens = await resArrayPersonagens.json();

            todosPersonagens.push(...arrayPersonagens.data);

            url = arrayPersonagens.links.next;
        }

        const detalhesPersonagens = await Promise.all(

            todosPersonagens.map(async (item) => {

                const resPersonagem = await fetch(
                    item.relationships.character.links.related
                )

                if (!resPersonagem.ok) {
                    throw new Error("Erro em buscar detalhes.");
                }

                const jsonPersonagem = await resPersonagem.json();

                return jsonPersonagem.data;
            })

        );

        console.log("Total:", detalhesPersonagens.length);
        console.log(detalhesPersonagens)


        container.innerHTML = "";

        detalhesPersonagens.forEach((personagem) => {
            const nome = personagem.attributes.name;
            const imagem =
                personagem.attributes.image?.original ||
                "./src/assets/image/Carta_Clow.png";

            const card = document.createElement("div");
            card.className = "card_characters";

            const img = document.createElement("img");

            img.src = imagem;
            img.alt = nome;

            img.onerror = () => {
                img.onerror = null;
                img.src = "./src/assets/image/Carta_Clow.png";
            };

            const titulo = document.createElement("h3");

            titulo.innerText = nome;

            card.appendChild(img);
            card.appendChild(titulo);

            container.appendChild(card);
        });
    } catch (erro) {
        console.error("Erro ao buscar dados da API:", erro);
    }
}

btn_search.addEventListener("click", async (e) => {
    e.preventDefault();
    animeID = Number(input_search.value);

    await buscarAnime(animeID);

    input_search.value = "";
})

btn_next.addEventListener("click", () => {
    animeID++;
    buscarAnime(animeID);
})

btn_prev.addEventListener("click", () => {
    if (animeID > 1) {
        animeID--;
    }
    buscarAnime(animeID);
})

buscarAnime(animeID);