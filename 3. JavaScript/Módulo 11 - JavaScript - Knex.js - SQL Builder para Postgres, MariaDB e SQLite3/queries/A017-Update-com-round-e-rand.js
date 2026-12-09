const knex = require('../config/database');
const updateRoundRand = knex('users').update({
    salary: knex.raw('round(rand() * ??, 2)' ['10000']) // round arredonda e rand valor randômico
})

updateRoundRand.then((data) => {
  console.log(data);
}).catch((e) => {
  console.log(e.message);
}).finally(() => {
  knex.destroy();
});