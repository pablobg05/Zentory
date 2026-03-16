module.exports = app => {
    const producto = require("../controllers/producto.controller.js");

    var router = require("express").Router();

    // Create a new Producto
    router.post("/", producto.create);

    // Retrieve all Productos
    router.get("/", producto.findAll);

    // Retrieve a single Producto with id
    router.get("/:id_producto", producto.findOne);

    // Update a Producto with id
    router.put("/:id_producto", producto.update);

    // Soft delete a Producto with id
    router.delete("/:id_producto", producto.softDelete);

    app.use("/api/productos", router);
}