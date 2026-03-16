module.exports = (sequelize, Sequelize) => {
    const Inventario = sequelize.define("inventario", {
        id_inventario: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        id_producto: {
            type: Sequelize.INTEGER,
            references: {
                model: 'producto',
                key: 'id_producto'
            }
        },
        cantidad_disponible: {
            type: Sequelize.INTEGER
        },
        ubicacion: {
            type: Sequelize.STRING
        },
        fecha_actualizacion: {
            type: Sequelize.DATE
        },
        eliminado: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
        }
    });
    return Inventario;
}