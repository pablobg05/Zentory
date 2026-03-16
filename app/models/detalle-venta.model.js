module.exports = (sequelize, Sequelize) => {
    const DetalleVenta = sequelize.define("detalle_venta", {
        id_detalle_venta: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        id_venta: {
            type: Sequelize.INTEGER,
            references: {
                model: 'venta',
                key: 'id_venta'
            }
        },
        id_producto: {
            type: Sequelize.INTEGER,
            references: {
                model: 'producto',
                key: 'id_producto'
            }
        },
        cantidad: {
            type: Sequelize.INTEGER
        },
        precio_unitario: {
            type: Sequelize.FLOAT
        },
        subtotal: {
            type: Sequelize.FLOAT
        },
        eliminado: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
        }
    });
    return DetalleVenta;
}