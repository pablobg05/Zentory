module.exports = (sequelize, Sequelize) => {
    const Cliente = sequelize.define("cliente", {
        id_cliente: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        nombre: {
            type: Sequelize.STRING
        },
        direccion: {
            type: Sequelize.STRING
        },
        telefono: {
            type: Sequelize.STRING
        },
        email: {
            type: Sequelize.STRING
        },
        fecha_registro: {
            type: Sequelize.DATE
        },
        eliminado: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
        }
    });
    return Cliente;
};