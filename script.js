const form = document.getElementById('search-form');
const input = document.getElementById('pokemon-input');
const card = document.getElementById('pokemon-card');
const errorMsg = document.getElementById('error-msg');

const pokeImg = document.getElementById('pokemon-img');
const pokeName = document.getElementById('pokemon-name');
const pokeId = document.getElementById('pokemon-id');
const pokeTypes = document.getElementById('pokemon-types');

async function buscarPokemon(busca) {
  // Limpa espaços e deixa em minúsculo (exigência da API)
  const termo = busca.trim().toLowerCase();
  const url = `https://pokeapi.co/api/v2/pokemon/${termo}`;

  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error('Pokémon não encontrado');
    }

    const dados = await resposta.json();

    // Preenche os dados na tela
    pokeImg.src = dados.sprites.other['official-artwork'].front_default || dados.sprites.front_default;
    pokeName.textContent = dados.name;
    pokeId.textContent = `Número: #${dados.id}`;

    // Extrai os tipos do Pokémon
    const tipos = dados.types.map(item => item.type.name).join(', ');
    pokeTypes.textContent = `Tipo: ${tipos}`;

    // Mostra o cartão e esconde erro
    card.classList.remove('hidden');
    errorMsg.classList.add('hidden');

  } catch (erro) {
    // Esconde o cartão e mostra mensagem de erro
    card.classList.add('hidden');
    errorMsg.classList.remove('hidden');
  }
}

// Escuta o envio do formulário
form.addEventListener('submit', (evento) => {
  evento.preventDefault(); // Evita recarregar a página
  if (input.value) {
    buscarPokemon(input.value);
  }
});

// Carrega o Pokémon 372 (Shelgon) automaticamente ao abrir
buscarPokemon('372');