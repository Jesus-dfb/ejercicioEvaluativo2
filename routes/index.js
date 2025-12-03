var express = require('express');
var router = express.Router();

var dataService = require('../data/dataService');

// función de ayuda para no repetir código
function getAllTypes() {
  // dataService devuelve un Set, lo convertimos en array
  return Array.from(dataService.findAllPokemonTypes());
}

// HOME: todos los Pokémon
router.get('/', function(req, res, next) {
  const pokemons = dataService.findAllPokemons();
  const types = getAllTypes();

  res.render('index', {
    title: 'PokéDex',
    pokemons,
    types,
    selectedType: 'Todos'
  });
});

// LISTADO POR TIPO (Agua, Fuego, etc.)
router.get('/tipo/:type', function(req, res, next) {
  const typeParam = decodeURIComponent(req.params.type);
  const pokemons = dataService.findAllPokemonsByType(typeParam);
  const types = getAllTypes();

  res.render('index', {
    title: 'PokéDex',
    pokemons,
    types,
    selectedType: typeParam
  });
});

// DETALLE DE UN POKÉMON
router.get('/pokemon/:id', function(req, res, next) {
  const pokemon = dataService.findPokemonById(req.params.id);

  if (!pokemon) {
    return next(); // 404
  }

  const types = getAllTypes();

  res.render('pokemon', {
    title: 'PokéDex - ' + pokemon.nombre,
    pokemon,
    types,
    selectedType: null
  });
});

module.exports = router;
