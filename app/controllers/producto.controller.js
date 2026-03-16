const e = require("express");
const db = require("../models");
const Producto = db.producto;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    // Validate request
    if (!req.body.id_producto) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Producto
    const producto = {
        codigo: req.body.codigo,
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        precio: req.body.precio,
        stock_minimo: req.body.stock_minimo
    };

    // Save Producto in the database
    Producto.create(producto)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Producto."
            });
        });
}

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.like]: `%${nombre}%` } } : null;
    Producto.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving productos."
            });
        });
}

exports.findOne = (req, res) => {
    const id_producto = req.params.id_producto;
    Producto.findByPk(id_producto)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find Producto with id=${id_producto}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Producto with id=" + id_producto
            });
        });
}

exports.update = (req, res) => {
    const id_producto = req.params.id_producto;
    Producto.update(req.body, {
        where: { id_producto: id_producto }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Producto was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Producto with id=${id_producto}. Maybe Producto was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while updating the Producto."
            });
        });
}

exports.softDelete = (req, res) => {
    const id_producto = req.params.id_producto;
    Producto.update({ eliminado: true }, {
        where: { id_producto: id_producto }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Producto was deleted successfully."
                });
            } else {
                res.send({
                    message: `Cannot delete Producto with id=${id_producto}. Maybe Producto was not found!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while deleting the Producto."
            });
        });
}