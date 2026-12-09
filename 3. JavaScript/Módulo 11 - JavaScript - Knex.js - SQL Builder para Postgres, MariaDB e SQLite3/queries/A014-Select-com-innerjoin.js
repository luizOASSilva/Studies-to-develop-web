const knex = require('../config/database');
const selectInnerJoin = knex('users as u')
    .lefttJ('profiles as p', 'u.id', 'p.user_id')
    .select(
        'u.id as uid',
        'p.id as pis',
        'p.bio',
        'u.first_name'
    );

console.log(selectInnerJoin);

selectInnerJoin.then(data => {
    console.log(data);
}).catch(e => {
    console.log(e);
}).finally(() => {
    knex.destroy();
});
