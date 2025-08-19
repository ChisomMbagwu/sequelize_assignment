const crypto = require('crypto')

module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Artistes', [
      {
        id: crypto.randomUUID(),
        name: 'Chisom',
        gender: 'Female',
       genre: 'Pop',
       country: 'Unknown',
       is_married: false,
       record_label: "DBA Music",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
       {
        id: crypto.randomUUID(),
        name: 'Mbagwu',
        gender: 'Male',
       genre: 'Rnb',
       country: 'Nigeria',
       is_married: true,
       record_label: "DBA Music",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Artistes', null, {});
  },
};