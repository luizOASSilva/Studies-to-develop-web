const knex = require('../config/database');
const selectLimit = knex('users')
    .select('id', 'first_name')
    .where('first_name', 'like', '%ma%')
    .orderBy('id', 'desc')
    .limit(3); // limita a 2 registros
selectLimit.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
});

const selectOffset = knex('users')
    .select('id', 'first_name')
    .where('first_name', 'like', '%ma%')
    .orderBy('id', 'desc')
    .offset(3); // pula dois registros antes e procurar o restane
selectOffset.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
});
