module.exports = (sequelize, Sequelize) => {
    const Producto = sequelize.define("producto", {
        id_producto: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        codigo: {
            type: Sequelize.STRING,
            unique: true
        },
        nombre: {
            type: Sequelize.STRING
        },
        descripcion: {
            type: Sequelize.STRING
        },
        precio: {
            type: Sequelize.FLOAT
        },
        stock_minimo: {
            type: Sequelize.INTEGER
        },
        eliminado: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
        }
    });
    return Producto;
}