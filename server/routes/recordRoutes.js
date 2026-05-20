const express = require("express");
const {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
} = require("../controllers/recordController");

const router = express.Router();

router.route("/").get(getRecords).post(createRecord);
router.route("/:id").put(updateRecord).delete(deleteRecord);

module.exports = router;
