const knex = require('../config/database');
const selectLike = knex('users')
    .select('id', 'first_name')
    .where('first_name', 'like', '%ma%')
    .orderBy('id', 'desc'); // Ordena em ordem decrescente
selectLike.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
});
