const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://synergySoftLabs:synergySoftLabs@synergysoftlabs.ah6nhp7.mongodb.net/main-websiteDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('Established a connection to the database'))
    .catch(err => console.log('Something went wrong when connecting to the database ', err));