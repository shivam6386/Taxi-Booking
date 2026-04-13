const mongoose=require("mongoose");

const marketingSchema = new mongoose.Schema({
  first: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
});

module.exports = mongoose.model("Marketing",marketingSchema);

