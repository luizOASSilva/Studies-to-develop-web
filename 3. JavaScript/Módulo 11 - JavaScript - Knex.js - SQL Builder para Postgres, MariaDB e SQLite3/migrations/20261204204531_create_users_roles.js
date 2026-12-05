exports.up = function(knex) { // quando executar a migração será o primeiro comando executado
  return knex.schema.createTable('users_roles', (table) => {
    table.integer('user_id').unsigned();
    table.foreign('user_id').references('users.id').onDelete('CASCADE').onUpdate('CASCADE');
    table.integer('roles_id').unsigned();
    table.foreign('roles_id').references('roles.id').onDelete('CASCADE').onUpdate('CASCADE');
    table.primary(['user_id', 'roles_id']);
  })
};

exports.down = function(knex) {
  return knex.schema.droptable('users_roles');
};

