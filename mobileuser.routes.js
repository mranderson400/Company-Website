const mobilecontroller = require("../controllers/mobilecontroller")


module.exports = app => {
    app.post("/api/mobile", mobilecontroller.create),
    app.get("/api/mobile", mobilecontroller.getOne)
}