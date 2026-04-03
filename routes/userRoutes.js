const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const { getUsers, updateUser } = require("../controllers/userController");

router.get("/", auth, role("admin"), getUsers);
router.put("/:id", auth, role("admin"), updateUser);

module.exports = router;