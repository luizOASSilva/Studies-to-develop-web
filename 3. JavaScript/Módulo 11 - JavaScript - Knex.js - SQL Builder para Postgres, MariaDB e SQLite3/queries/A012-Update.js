const knex = require('../config/database');
const select = knex.from('users').where('id', '=', 29);
const update = knex.from('users')
  .update({
    first_name: 'Luiz',
    last_name: 'Silva'
  }).where('id', '=', 29)


console.log(select.toString());

select.then(data => {
    console.log(data);
}).catch(e => {
    console.log(e);
}).finally(() => {
    knex.destroy();
});

update.then(data => {
    console.log(data);
}).catch(e => {
    console.log(e);
}).finally(() => {
    knex.destroy();
});

select.update({
    first_name: 'Julia',
    last_name: 'Veloso'
  }).where('id', '=', 29)

