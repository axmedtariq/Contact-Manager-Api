const express = require("express");
const { registerUser, LoginUser, CurrentUser, } = require("../Controllers/userController");
const validateToken = require("../Middleware/ValidateTokenHandler")
const router = express.Router();

router.post("/register", registerUser)

router.post("/login", LoginUser )


router.get("/current", validateToken, CurrentUser)

module.exports = router;