  const knex = require('../config/database');
const deleteSql = knex('users')
  .delete()
  .where({ id: 55 })

console.log(deleteSql.toString());

deleteSql.then(data => {
    console.log(data);
}).catch(e => {
    console.log(e);
}).finally(() => {
    knex.destroy();
});
