const knex = require('../config/database');
const insertRoles = knex('roles').insert([
    { name: 'POST' },
    { name: 'PUT' },
    { name: 'DELETE' },
    { name: 'GET' },
]);

insertRoles.then((data) => {
  console.log(data);
}).catch((e) => {
  console.log(e.message);
}).finally(() => {
  knex.destroy();
});
