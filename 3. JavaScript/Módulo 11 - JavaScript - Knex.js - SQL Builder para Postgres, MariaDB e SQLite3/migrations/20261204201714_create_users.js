exports.up = function(knex) { // quando executar a migração será o primeiro comando executado
  return knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('first_name', 150).notNullable();
    table.string('last_name', 150);
    table.string('email', 255).notNullable().unique();
    table.string('password_hash', 255).notNullable();
    table.decimal('salary', 15, 2).notNullable();
    table.timestamps(true, true);
  })
};

exports.down = function(knex) {
  return knex.schema.droptable('users');
};
