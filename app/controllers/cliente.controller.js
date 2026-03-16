const e = require("express");
const db = require("../models");
const Cliente = db.cliente;
const Op = db.Sequelize.Op;
exports.create = (req, res) => {
    // Validate request
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Cliente
    const cliente = {
        nombre: req.body.nombre,
        direccion: req.body.direccion,
        telefono: req.body.telefono,
        email: req.body.email,
        fecha_registro: req.body.fecha_registro
    };

    // Save Cliente in the database
    Cliente.create(cliente)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Cliente."
            });
        });
}

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.like]: `%${nombre}%` } } : null;
    Cliente.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving clientes."
            });
        });
}

exports.findOne = (req, res) => {
    const id_cliente = req.params.id_cliente;
    Cliente.findByPk(id_cliente)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find Cliente with id=${id_cliente}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Cliente with id=" + id_cliente
            });
        });
}

exports.update = (req, res) => {
    const id_cliente = req.params.id_cliente;

    Cliente.update(req.body, {
        where: { id_cliente: id_cliente }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Cliente was updated successfully."
                });
            } else {
                res.status(404).send({
                    message: `Cannot update Cliente with id=${id_cliente}. Maybe Cliente was not found or req.body is empty.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Cliente with id=" + id_cliente
            });
        });
}

exports.softDelete = (req, res) => {
    const id_cliente = req.params.id_cliente;
    Cliente.update({ eliminado: true }, {
        where: { id_cliente: id_cliente }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Cliente was deleted successfully."
                });
            } else {
                res.status(404).send({
                    message: `Cannot delete Cliente with id=${id_cliente}. Maybe Cliente was not found.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error deleting Cliente with id=" + id_cliente
            });
        });
}