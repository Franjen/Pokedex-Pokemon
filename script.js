const contenedor = document.querySelector("#contenedor");

const buscador = document.querySelector("#buscador");

const generacion = document.querySelector("#generacion");

const modal = document.querySelector("#modal");

const detallePokemon =
    document.querySelector("#detallePokemon");

const cerrar =
    document.querySelector("#cerrar");

const sonidoPokemon =
    document.querySelector("#sonidoPokemon");

let listaPokemon = [];



const regiones = {

    1: "kanto",
    2: "johto",
    3: "hoenn",
    4: "sinnoh",
    5: "unova",
    6: "kalos",
    7: "alola",
    8: "galar",
    9: "paldea"

};



const tiposES = {

    normal: "Normal",
    fire: "Fuego",
    water: "Agua",
    electric: "Eléctrico",
    grass: "Planta",
    ice: "Hielo",
    fighting: "Lucha",
    poison: "Veneno",
    ground: "Tierra",
    flying: "Volador",
    psychic: "Psíquico",
    bug: "Bicho",
    rock: "Roca",
    ghost: "Fantasma",
    dragon: "Dragón",
    dark: "Siniestro",
    steel: "Acero",
    fairy: "Hada"

};



// OBTENER GENERACIÓN

const obtenerGeneracion = async (numero) => {

    contenedor.innerHTML = "";

    const respuesta =
        await fetch(

            `https://pokeapi.co/api/v2/generation/${numero}`

        );

    const datos =
        await respuesta.json();

    const pokemones =
        datos.pokemon_species;



    const promesas =

        pokemones.map(

            pokemon => {

                const id =
                    pokemon.url.split("/")[6];

                return fetch(

                    `https://pokeapi.co/api/v2/pokemon/${id}`

                )

                    .then(

                        respuesta =>

                            respuesta.json()

                    );

            }

        );



    listaPokemon =
        await Promise.all(promesas);



    // Ordenar por número de Pokédex

    listaPokemon.sort(

        (a, b) => a.id - b.id

    );



    await mostrarPokemon(

        listaPokemon

    );

};



// MOSTRAR TARJETAS

const mostrarPokemon = async (pokemones) => {

    contenedor.innerHTML = "";



    for (const pokemon of pokemones) {

        const {

            id,
            name,
            height,
            weight,
            sprites,
            abilities,
            types,
            stats

        } = pokemon;



        const habilidades =

            await Promise.all(

                abilities.map(

                    async habilidad => {

                        const respuesta =

                            await fetch(

                                habilidad.ability.url

                            );

                        const datos =

                            await respuesta.json();



                        const nombreES =

                            datos.names.find(

                                n =>

                                    n.language.name === "es"

                            );



                        return nombreES

                            ? nombreES.name

                            : habilidad.ability.name;

                    }

                )

            );



        const tipo =

            types.map(

                tipo =>

                    tiposES[

                    tipo.type.name

                    ]

            );



        const tipoPrincipal =

            types[0].type.name;



        const hp =
            stats[0].base_stat;

        const ataque =
            stats[1].base_stat;

        const defensa =
            stats[2].base_stat;

        const velocidad =
            stats[5].base_stat;



        contenedor.innerHTML += `

        <div class="tarjeta ${tipoPrincipal}">

            <h2 class="numero">

            #${String(id).padStart(3, "0")}

            </h2>

            <h2>

            ${name.toUpperCase()}

            </h2>

            <img

            src="${sprites.front_default}"

            onclick="mostrarDetalle(${id})"

            >

            <p class="tipo">

            Tipo:

            ${tipo.join(", ")}

            </p>

            <p class="habilidad">

            Habilidades:

            ${habilidades.join(", ")}

            </p>

            <p>

            Altura:

            ${height}

            </p>

            <p>

            Peso:

            ${weight}

            </p>



            <div class="estadisticas">

                <p>

                HP: ${hp}

                </p>

                <p>

                Ataque: ${ataque}

                </p>

                <p>

                Defensa: ${defensa}

                </p>

                <p>

                Velocidad: ${velocidad}

                </p>

            </div>

        </div>

        `;

    }

};

// MODAL CON DESCRIPCIÓN, SONIDO Y EVOLUCIONES

const mostrarDetalle = async (id) => {

    const respuestaSpecies =
        await fetch(

            `https://pokeapi.co/api/v2/pokemon-species/${id}`

        );

    const datosSpecies =
        await respuestaSpecies.json();



    const descripcion =
        datosSpecies.flavor_text_entries.find(

            texto =>

                texto.language.name === "es"

        );



    // Cadena evolutiva

    const respuestaEvolucion =
        await fetch(

            datosSpecies.evolution_chain.url

        );

    const datosEvolucion =
        await respuestaEvolucion.json();



    let evoluciones = [];



    let actual =
        datosEvolucion.chain;



    while (actual) {

        evoluciones.push(

            actual.species.name

        );



        actual =

            actual.evolves_to[0];

    }



    const imagenesEvoluciones =

        await Promise.all(

            evoluciones.map(

                async nombre => {

                    const respuesta =

                        await fetch(

                            `https://pokeapi.co/api/v2/pokemon/${nombre}`

                        );



                    const datos =

                        await respuesta.json();



                    return `

                <div>

                    <img

                    src="${datos.sprites.front_default}">

                    <p>

                    ${datos.name.toUpperCase()}

                    </p>

                </div>

                `;

                }

            )

        );



    // Obtener Pokémon seleccionado

    const pokemon =

        listaPokemon.find(

            pokemon =>

                pokemon.id === id

        );



    // Sonido oficial

    sonidoPokemon.src =

        `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`;



    sonidoPokemon.play();




    detallePokemon.innerHTML = `

        <h1>

        #${String(id).padStart(3, "0")}

        ${pokemon.name.toUpperCase()}

        </h1>



        <img

        src="${pokemon.sprites.other["official-artwork"].front_default}"

        >



        <div class="descripcion">

        ${descripcion

            ? descripcion.flavor_text

            : "No existe descripción disponible."}

        </div>



        <div class="evoluciones">

        <h2>

        Evoluciones

        </h2>



        <div

        style="display:flex;
        justify-content:center;
        gap:20px;">

        ${imagenesEvoluciones.join("")}

        </div>



        </div>

    `;



    modal.style.display = "block";

};




// CERRAR MODAL

cerrar.addEventListener(

    "click",

    () => {

        modal.style.display = "none";

        sonidoPokemon.pause();

    }

);




// CERRAR AL HACER CLICK FUERA

window.addEventListener(

    "click",

    (evento) => {

        if (evento.target === modal) {

            modal.style.display = "none";

            sonidoPokemon.pause();

        }

    }

);




// CAMBIAR REGIÓN

generacion.addEventListener(

    "change",

    () => {

        document.body.className =

            regiones[generacion.value];



        obtenerGeneracion(

            generacion.value

        );

    }

);




// BUSCADOR

buscador.addEventListener(

    "keyup",

    () => {

        const texto =

            buscador.value.toLowerCase();



        const filtrados =

            listaPokemon.filter(

                pokemon =>

                    pokemon.name.includes(

                        texto

                    )

            );



        mostrarPokemon(

            filtrados

        );

    }

);




// INICIAR CON KANTO

obtenerGeneracion(1);