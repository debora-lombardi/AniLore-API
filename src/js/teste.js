
// fetch("https://gutendex.com/books/?languages=pt")  
//     .then(response => response.json())
//     .then(data => {
//         console.log(data)
//     });

    
// fetch("https://api.jikan.moe/v4/top/anime")
//     .then(response => response.json())
//     .then(data => {
//         console.log(data);
//     });


// fetch("https://api.mc-craft.com/mobs/en")
//     .then(response => response.json())
//     .then(data => {
//         console.log(data);
//     });


// const img = document.getElementById("img")

// fetch("https://kitsu.io/api/edge/anime/207/relationships/anime-characters")
//     .then(response => response.json())
//     .then(data => {
//         console.log(data);
//         img.src = data.data.data[0].id
//     });

// ==================================================================================================================================

/*  link para a aba com as informações do anime: https://kitsu.io/api/edge/anime/207

    link de uma lista de personagens personagens:
    
    "attributes": {
        "relationships": {
            "characters": {
                "links": {
                    "related": "https://kitsu.io/api/edge/anime/207/characters"
                 }
             }
        }
    }

    link para um personaegm espacifico:"character":
    
    "data": [
        {
            "id": "65662",
            "character": {
                "links": {
                    "related": "https://kitsu.io/api/edge/media-characters/65662/character"
                }
            },
        }      
    ]

    onde fica a imagem dos personagens:
    
    {
        data": {
            "id": "4345"
        },

        "attributes": {
            "image": { 
                "original": "https://media.kitsu.app/characters/images/4345/original.jpg",
            }
        }
    }
 
*/

// fetch("https://kitsu.io/api/edge/anime/207")
//     .then(res => res.json())
//     .then(data => {
//         console.log(data.data.relationships.characters.links.related)
//     })


const nome_anime = document.getElementById("nome_anime");
const capa_anime = document.getElementById("capa_anime");
const eps = document.getElementById("eps");
const sinopse = document.getElementById("sinopse");
const nome_personagem = document.getElementById("nome_personagem");

const img_persongem = document.getElementById("img_persongem");

async function buscarAnime() {

    const res = await fetch("https://kitsu.io/api/edge/anime/207");

    const dados = await res.json();

    console.log(dados);

    nome_anime.innerText = dados.data.attributes.canonicalTitle;
    capa_anime.src = dados.data.attributes.posterImage.tiny;
    eps.innerText = dados.data.attributes.episodeCount;
    sinopse.innerText = dados.data.attributes.synopsis;

    const resArrayPersonagens = await fetch(dados.data.relationships.characters.links.related);

    const arrayPersonagens = await resArrayPersonagens.json();

    console.log(arrayPersonagens);

    const resUmPersonagem = await fetch(arrayPersonagens.data[9].relationships.character.links.related);

    const umPersonagem = await resUmPersonagem.json();

    console.log(umPersonagem);

    nome_personagem.innerText = umPersonagem.data.attributes.name;

    img_persongem.src = umPersonagem.data.attributes.image.original;
}

buscarAnime();

// fetch('https://kitsu.io/api/edge/anime/207')
//     .then(response => response.json())
//     .then(data => {
//         console.log('Anime:', data.data.attributes.canonicalTitle);
//         console.log('Avaliação:', data.data.attributes.averageRating);
//     })


// const poster_image = document.getElementById("poster_image")
// const title_anime = document.getElementById("title_anime")
// const original_title = document.getElementById("original_title")
// const synopsis = document.getElementById("synopsis")

// const container = document.getElementById("container")


// async function buscarAnime() {

//     const res = await fetch("https://kitsu.io/api/edge/anime/207");

//     const dados = await res.json();

//     console.log(dados.data);

//     title_anime.innerText = dados.data.attributes.canonicalTitle;
//     poster_image.src = dados.data.attributes.posterImage.original;
//     original_title.innerText = dados.data.attributes.titles.ja_jp;
//     synopsis.innerText = dados.data.attributes.synopsis;

//     const resArrayPersonagens = await fetch(dados.data.relationships.characters.links.related);

//     const arrayPersonagens = await resArrayPersonagens.json();

//     console.log(arrayPersonagens);

//     const resUmPersonagem = await fetch(arrayPersonagens.data[9].relationships.character.links.related);

//     const umPersonagem = await resUmPersonagem.json();

//     console.log(umPersonagem);

//     umPersonagem.forEach(element => {
//             const card = document.createElement("div")
//             card.className = "card_characters"
//             card.innerHTML = `
                
                

//                     <img id="character" src="${element.data.attributes.image.original}" alt="${element.data.attributes.name}">
//                     <h3 id="name">${element.data.attributes.name}</h3>

                      
            
//             `
//             container.appendChild(card)

//         });

// }

// buscarAnime()