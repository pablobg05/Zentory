const e = require("express");
const db = require("../models");
const DetalleVenta = db.detalle_venta;
const Op = db.Sequelize.Op;
exports.create = (req, res) => {
    // Validate request
    if (!req.body.id_venta) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a DetalleVenta
    const detalleVenta = {
        id_venta: req.body.id_venta,
        id_producto: req.body.id_producto,
        cantidad: req.body.cantidad,
        precio_unitario: req.body.precio_unitario,
        subtotal: req.body.subtotal
    };

    // Save DetalleVenta in the database
    DetalleVenta.create(detalleVenta)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the DetalleVenta."
            });
        });
}

exports.findAll = (req, res) => {
    const id_venta = req.query.id_venta;
    var condition = id_venta ? { id_venta: { [Op.eq]: `${id_venta}` } } : null;
    DetalleVenta.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving detalle_ventas."
            });
        });
}

exports.findOne = (req, res) => {
    const id_detalle_venta = req.params.id_detalle_venta;
    DetalleVenta.findByPk(id_detalle_venta)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find DetalleVenta with id=${id_detalle_venta}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving DetalleVenta with id=" + id_detalle_venta
            });
        });
}

exports.update = (req, res) => {
    const id_detalle_venta = req.params.id_detalle_venta;
    DetalleVenta.update(req.body, {
        where: { id_detalle_venta: id_detalle_venta }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "DetalleVenta was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update DetalleVenta with id=${id_detalle_venta}. Maybe DetalleVenta was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating DetalleVenta with id=" + id_detalle_venta
            });
        });
}

exports.softDelete = (req, res) => {
    const id_detalle_venta = req.params.id_detalle_venta;
    DetalleVenta.update({ eliminado: true }, {
        where: { id_detalle_venta: id_detalle_venta }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "DetalleVenta was soft deleted successfully."
                });
            } else {
                res.send({
                    message: `Cannot delete DetalleVenta with id=${id_detalle_venta}. Maybe DetalleVenta was not found!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error deleting DetalleVenta with id=" + id_detalle_venta
            });
        });
}