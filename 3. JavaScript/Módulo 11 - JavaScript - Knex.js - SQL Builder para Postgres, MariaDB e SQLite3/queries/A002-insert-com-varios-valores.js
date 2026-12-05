const knex = require('../config/database');

const data = [
    {
        first_name: 'Julia',
        last_name: 'Veloso',
        email: 'julialinda123@gmail.com',
        password_hash: 'asadasd#2213as',
        salary: 75000
    },
    {
        first_name: 'José',
        last_name: 'Márcio',
        email: 'markjosoares727@gmail.com',
        password_hash: 'asadasd#2213as',
        salary: 55000
    }
] // para inserir vários valores basta colocar os objetos dentro de um array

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
