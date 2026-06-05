const express = require('express');
const { purchesProduct, Commissions } = require('../controller/purches.controller');

const routes = express.Router();

routes.post("/purches", purchesProduct);

routes.get("/commissions", Commissions);

module.exports = routes;