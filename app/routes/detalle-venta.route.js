module.exports = app => {
    const detalle_venta = require("../controllers/detalle-venta.controller.js");

    var router = require("express").Router();

    // Create a new DetalleVenta
    router.post("/", detalle_venta.create);

    // Retrieve all DetalleVentas
    router.get("/", detalle_venta.findAll);

    // Retrieve a single DetalleVenta with id
    router.get("/:id", detalle_venta.findOne);

    // Update a DetalleVenta with id
    router.put("/:id", detalle_venta.update);

    // Soft delete a DetalleVenta with id
    router.delete("/:id", detalle_venta.softDelete);

    app.use("/api/detalle-ventas", router);
}