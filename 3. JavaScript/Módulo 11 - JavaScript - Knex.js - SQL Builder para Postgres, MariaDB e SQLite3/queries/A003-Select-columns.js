const knex = require('../config/database');

const select = knex('users');
console.log(select.toString()); // verificar a querie que está sendo enviada para o mysql
console.log(select.toSQL().toNative());

select.then(data => {
    console.log(data); // todas as consultas / SELECT * FROM users

    // ou podemos percorrer um campo específico do objeto
    for(const user of data) {
        console.log(user);
    }
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});

const selectSpecificColumn = knex('users').select('email', 'first_name'); // selecionar colunas especificas(uma ou mais)

selectSpecificColumn.then(data => {
    console.log(data); 
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});

const selectColumnwithAlias = knex('users').select('u.email as uemail'); // selecionar colunas com alias

selectColumnwithAlias.then(data => {
    console.log(data); 
}).catch(e => {
    console.log('ERRO: ', e.message);
}).finally(() => {
    knex.destroy();
});
