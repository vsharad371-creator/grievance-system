const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  createGrievance,
  getGrievances,
  searchGrievance,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
} = require("../controllers/grievanceController");

// All routes are protected with JWT
router.use(protect);

router.get("/search", searchGrievance);        // GET /api/grievances/search?title=xyz
router.post("/", createGrievance);             // POST /api/grievances
router.get("/", getGrievances);                // GET /api/grievances
router.get("/:id", getGrievanceById);          // GET /api/grievances/:id
router.put("/:id", updateGrievance);           // PUT /api/grievances/:id
router.delete("/:id", deleteGrievance);        // DELETE /api/grievances/:id

module.exports = router;
