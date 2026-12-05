const knex = require('../config/database');

const select = knex('users').select('*').where('id', '=', 1); // SELECT * FROM users WHERE id = 10

select.then(data => {
    console.log(data);
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});

const outroSelect = knex('users').select().where({ id: 3, first_name: 'Júlia' }); // permite mais de uma condicional e enviar objetos compatívesi para teste na consulta

outroSelect.then(data => {
    console.log(data);
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});

const orWhereSelect = knex('users').select('*').where('id', '=', 1).orWhere('id', '=', 3); // permite selecionar com duas condicionais com OU onde apenas uma das condições precisam ser verdade

orWhereSelect.then(data => {
    console.log(data);
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});

const andWhereSelect = knex('users').select('*').where('first_name', '=', 'Luiz').andWhere('id', '=', 2); // permite selecionar com duas condicionais com E onde as duas condições precisam ser verdade

orWhereSelect.then(data => {
    console.log(data);
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});
