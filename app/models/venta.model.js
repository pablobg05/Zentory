module.exports = (sequelize, Sequelize) => {
    const Venta = sequelize.define("venta", {
        id_venta: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        id_cliente: {
            type: Sequelize.INTEGER,
            references: {
                model: 'cliente',
                key: 'id_cliente'
            }
        },
        fecha_venta: {
            type: Sequelize.DATE
        },
        total: {
            type: Sequelize.FLOAT
        },
        descuento: {
            type: Sequelize.FLOAT
        },
        impuesto: {
            type: Sequelize.FLOAT
        },
        estado: {
            type: Sequelize.STRING
        },
        eliminado: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
        }
    });
    return Venta;
}