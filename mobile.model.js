const mongoose = require("mongoose");

const MobileDevelopmentSchema = new mongoose.Schema({
  platform: {
    type: [String],
    
  },
  device: {
    type: [String],
    
  },
  stage: {
    type: String,
    
  },
});

const Mobile = mongoose.model("MobileDevelopment", MobileDevelopmentSchema);

module.exports = Mobile;
