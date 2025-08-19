const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('music', 'root', 'chichi2022', {
    "host": 'localhost',
   "dialect": 'mysql',
});

module.exports = sequelize;