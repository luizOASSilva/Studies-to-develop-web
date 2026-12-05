const knexFile = require('../knexfile');
const knex = require('knex')(knexFile.staging);

module.exports = knex;
