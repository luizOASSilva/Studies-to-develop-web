const knex = require('../config/database');
const selectIn = knex('users') // pesquisa valores em ids específicos
    .select('id', 'first_name')
    .whereIn('id',  [10, 15, 20, 25]);

selectIn.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
})