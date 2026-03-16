module.exports = app => {
    const venta = require("../controllers/venta.controller.js");

    var router = require("express").Router();

    // Create a new Venta
    router.post("/", venta.create);

    // Retrieve all Ventas
    router.get("/", venta.findAll);

    // Retrieve a single Venta with id
    router.get("/:id", venta.findOne);

    // Update a Venta with id
    router.put("/:id", venta.update);

    // Soft delete a Venta with id
    router.delete("/:id", venta.softDelete);

    app.use("/api/ventas", router);
}