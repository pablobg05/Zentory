const e = require("express");
const db = require("../models");
const Venta = db.venta;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    // Validate request
    if (!req.body.id_cliente) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Venta
    const venta = {
        id_cliente: req.body.id_cliente,
        fecha_venta: req.body.fecha_venta,
        total: req.body.total,
        descuento: req.body.descuento,
        impuesto: req.body.impuesto,
        estado: req.body.estado
    };

    // Save Venta in the database
    Venta.create(venta)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Venta."
            });
        });
}

exports.findAll = (req, res) => {
    const id_cliente = req.query.id_cliente;
    var condition = id_cliente ? { id_cliente: { [Op.eq]: `${id_cliente}` } } : null;
    Venta.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving ventas."
            });
        });
}

exports.findOne = (req, res) => {
    const id_venta = req.params.id_venta;
    Venta.findByPk(id_venta)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find Venta with id=${id_venta}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Venta with id=" + id_venta
            });
        });
}

exports.update = (req, res) => {
    const id_venta = req.params.id_venta;
    Venta.update(req.body, {
        where: { id_venta: id_venta }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Venta was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Venta with id=${id_venta}. Maybe Venta was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Venta with id=" + id_venta
            });
        });
}

exports.softDelete = (req, res) => {
    const id_venta = req.params.id_venta;
    Venta.update({ eliminado: true }, {
        where: { id_venta: id_venta }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Venta was deleted successfully."
                });
            } else {
                res.send({
                    message: `Cannot delete Venta with id=${id_venta}. Maybe Venta was not found!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Venta with id=" + id_venta
            });
        });
}