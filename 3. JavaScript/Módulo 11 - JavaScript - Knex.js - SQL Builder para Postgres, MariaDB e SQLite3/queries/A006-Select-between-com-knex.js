const knex = require('../config/database');
const selectWhereBetween = knex('users').select('*').whereBetween('id', [80, 83]); // Seleciona usuário com id entre 80 e 83

selectWhereBetween.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
})

const selectAndBetween = knex('users').select('*').whereBetween('id', [10, 15]).andWhereBetween('id', [12, 13]); // Seleciona usuário com id entre 80 e 83 e permite outro where

selectAndBetween.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
})
