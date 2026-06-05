const express = require('express');
const { addAdmin, viewAdmin,  viewHierarchy } = require('../controller/index.controller');

const routes = express.Router();

routes.post("/add-admin", addAdmin);
routes.get("/view-admin", viewAdmin);

routes.get("/hierarchy", viewHierarchy);

module.exports = routes;