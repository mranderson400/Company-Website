const express = require("express");
const cors = require("cors");
const port = 8000;
const colors = require('colors');
const path = require('path')

require("./config/mongoose.config");
const app = express();

app.use(cors());
app.use(express.json(), express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, '../client/build')));

require("./routes/mobileuser.routes")(app)
require("./routes/user.routes")(app)


app.listen(port, () => 
    console.log(colors.bgCyan(`Listening on port ${port} for requests to respond to.`)
));
