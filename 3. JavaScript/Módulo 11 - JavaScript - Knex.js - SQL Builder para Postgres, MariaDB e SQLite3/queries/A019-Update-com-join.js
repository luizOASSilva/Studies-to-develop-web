const knex = require('../config/database');
const updateComJoin = knex('users as u')
    .join('profile as p', 'u.id', 'p.user_id')
    .update({
        'p.bio': knex.raw('CONCAT(p.bio, "atualizado")')
    })
    .where({
        'u.first_name': 'katelyn'
    });

    console.log(updateComJoin.toString());

updateComJoin.then((data) => {
  console.log(data);
}).catch((e) => {
  console.log(e.message);
}).finally(() => {
  knex.destroy();
});