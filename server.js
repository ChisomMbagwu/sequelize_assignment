// IMPORT EXPRESS
const express = require('express');
const sequelize = require('./database/database');
const router = require('./routes/artisteRoute');
const PORT = 2100;

// INSTANTIATE 
const app = express();

app.use(express.json());

app.use(router);

const database = async () => {
try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
} catch (error) {
    console.error('Unable to connect to the database:', error.message);
}};

database();

app.listen(PORT, () => {
console.log(`Server is listening on port ${PORT}`);
});