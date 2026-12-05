const knex = require('../config/database');

const data = {
    first_name: 'Luiz',
    last_name: 'Silva',
    email: 'teste@gmail.com',
    password_hash: 'asadasd#2213as',
    salary: 25000
};

const insert = knex('users').insert(data);
console.log(insert.toString()); // verificar a querie que está sendo enviada para o mysql
console.log(insert.toSQL().toNative());

insert.then(data => {
    console.log(data);
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});
