exports.up = function(knex) { // quando executar a migração será o primeiro comando executado
  return knex.schema.createTable('roles', (table) => {
    table.increments('id').primary();
    table.string('name', 150).notNullable().unique();
  })
};

exports.down = function(knex) {
  return knex.schema.droptable('roles');
};
