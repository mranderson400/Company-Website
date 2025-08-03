const MobileDevelopment = require('../models/mobile.model');

module.exports.create = (req, res) => {
    MobileDevelopment.create(req.body)
        .then(newMobileForm => {
            return res.json(newMobileForm)
        }).catch(err => {
            return res.status(400).json(err)
        })
}
module.exports.getOne = (req, res) => {
    MobileDevelopment.findById({ _id: req.params.id })
        .then(User => {
            return res.json(User)
        })
        .catch(err => {
            return res.json(err)
        })
}

module.exports.getOne = (req, res) => {
    MobileDevelopment.findById({ _id: req.params.id })
        .then(MobileDevelopment => {
            return res.json(MobileDevelopment)
        })
        .catch(err => {
            return res.json(err)
        })
}