const mongoose = require("mongoose");
const ContactSchema = mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "user",
    },
    name:{
        type:String,
        required:  [true, "please add the contact name"],
    },
    email:{
        type:String,
        required:  [true, "please add the contact Email"],
    },
    phone:{
        type:String,
        required:  [true, "please add the  Phone Number"],
    },
}, {
    timeStamps: true,
});

module.exports = mongoose.model("Contact", ContactSchema)

