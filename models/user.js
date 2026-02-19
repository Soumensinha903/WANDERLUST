const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// ✅ force plugin to be a function
const passportLocalMongoose =
  require("passport-local-mongoose").default || require("passport-local-mongoose");

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
});

// ✅ now plugin receives a FUNCTION
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
