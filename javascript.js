const traducaoTipos = {
    fire: "Fogo",
    water: "Água",
    grass: "Planta",
    electric: "Elétrico",
    ice: "Gelo",
    fighting: "Lutador",
    poison: "Veneno",
    ground: "Terrestre",
    flying: "Voador",
    psychic: "Psíquico",
    bug: "Inseto",
    rock: "Pedra",
    ghost: "Fantasma",
    dragon: "Dragão",
    dark: "Sombrio",
    steel: "Aço",
    fairy: "Fada",
    normal: "Normal"
};
const cenariosPorTipo = {
    steel: "img/cenarios/aco.jpeg",
    dragon: "img/cenarios/dragao.jpeg",
    electric: "img/cenarios/eletrico.jpeg",
    fairy: "img/cenarios/fada.jpeg",
    ghost: "img/cenarios/fantasma.jpeg",
    fire: "img/cenarios/fogo.jpeg",
    ice: "img/cenarios/gelo.jpeg",
    bug: "img/cenarios/inseto.jpeg",
    fighting: "img/cenarios/lutador.jpeg",
    normal: "img/cenarios/normal.jpeg",
    grass: "img/cenarios/planta.jpeg",
    psychic: "img/cenarios/psiquico.jpeg",
    rock: "img/cenarios/rocha.jpeg",
    dark: "img/cenarios/sombrio.jpeg",
    ground: "img/cenarios/terrestre.jpeg",
    poison: "img/cenarios/venenoso.jpeg",
    flying: "img/cenarios/voador.jpeg",
    water: "img/cenarios/agua.jpeg"
};
const botao = document.querySelector("button");
const imagem = document.querySelector("#imagem");
const nome = document.querySelector("#nome");
const pokemonnumero = document.querySelector("#pokemonnumero");
const tipos = document.querySelector("#tipos");
const descricao = document.querySelector("#descricao");
botao.addEventListener("click", function() {
    const numero = Math.floor(Math.random() * 1025) + 1;
 fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`)
 .then(response => response.json())
 .then(pokemon => {
   const tipoPrincipal = pokemon.types[0].type.name;

const cenario = cenariosPorTipo[tipoPrincipal];

if (cenario) {
    document.body.style.backgroundImage = `url('${cenario}')`;
}
console.log("Tipo:", tipoPrincipal);
console.log("Cenário:", cenario);
    document.body.dataset.tipo = tipoPrincipal;
    console.log(pokemon);
    nome.textContent = pokemon.name;
    imagem.src = pokemon.sprites.front_default;
    pokemonnumero.textContent = `Pokémon nº ${pokemon.id}`;
if (pokemon.types.length === 1) {

    tipos.textContent = `Tipo: ${traducaoTipos[pokemon.types[0].type.name]}`;

} else {

    tipos.textContent = `Tipos: ${traducaoTipos[pokemon.types[0].type.name]} / ${traducaoTipos[pokemon.types[1].type.name]}`;

}

    descricao.textContent = pokemon.description;
 })
    
});