const e = require("express");
const db = require("../models");
const Inventario = db.inventario;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    // Validate request
    if (!req.body.id_inventario) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Inventario
    const inventario = {
        id_producto: req.body.id_producto,
        cantidad_disponible: req.body.cantidad_disponible,
        ubicacion: req.body.ubicacion
    };

    // Save Inventario in the database
    Inventario.create(inventario)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Inventario."
            });
        });
}

exports.findAll = (req, res) => {
    const id_producto = req.query.id_producto;
    var condition = id_producto ? { id_producto: { [Op.eq]: `${id_producto}` } } : null;
    Inventario.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving inventarios."
            });
        });
}

exports.findOne = (req, res) => {
    const id_inventario = req.params.id_inventario;
    Inventario.findByPk(id_inventario)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find Inventario with id=${id_inventario}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Inventario with id=" + id_inventario
            });
        });
}

exports.update = (req, res) => {
    const id_inventario = req.params.id_inventario;

    // Always update the timestamp when the record is modified
    const updateData = {
        ...req.body,
        fecha_actualizacion: new Date()
    };

    Inventario.update(updateData, {
        where: { id_inventario: id_inventario }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Inventario was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Inventario with id=${id_inventario}. Maybe Inventario was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Inventario with id=" + id_inventario
            });
        });
}

exports.softDelete = (req, res) => {
    const id_inventario = req.params.id_inventario;
    Inventario.update({ eliminado: true }, {
        where: { id_inventario: id_inventario }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Inventario was deleted successfully."
                });
            } else {
                res.send({
                    message: `Cannot delete Inventario with id=${id_inventario}. Maybe Inventario was not found!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Inventario with id=" + id_inventario
            });
        });
}