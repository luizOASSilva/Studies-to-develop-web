const knex = require('../config/database');
const selectLike = knex('users')
    .select('id', 'first_name')
    .where('first_name', 'like', '%ma%'); // pesquisa dado que corresponda ao like

selectLike.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
});

const selectOutroLike = knex('users').select('id', 'first_name').where('first_name', 'like', '___'); // pesquisa dados com 3 caracteres

selectOutroLike.then(data => {
    console.log(data);
})
.catch(e => {
    console.log(e);
})
.finally(() => {
    knex.destroy();
});