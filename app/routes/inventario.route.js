module.exports = app => {
    const inventario = require("../controllers/inventario.controller.js");

    var router = require("express").Router();

    // Create a new Inventario
    router.post("/", inventario.create);

    // Retrieve all Inventarios
    router.get("/", inventario.findAll);

    // Retrieve a single Inventario with id
    router.get("/:id_inventario", inventario.findOne);

    // Update a Inventario with id
    router.put("/:id_inventario", inventario.update);

    // Soft delete a Inventario with id
    router.delete("/:id_inventario", inventario.softDelete);

    app.use("/api/inventarios", router);
}