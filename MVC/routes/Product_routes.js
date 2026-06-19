const express = require('express');
const {insert, display, update, Delete} = require("../controller/productController")
const route = require('route');

route.post("/insert",insert);
route.post("/display",display);
route.post("/update",update);
route.post("/delete",Delete);

module.exports = route();