const express = require("express");
const router = express.Router();
const placementCtrl = require("../controllers/placementCtrl");
const authAdmin = require("../middleware/adminAuth");
const auth = require("../middleware/auth");

router.post("/placements",authAdmin, placementCtrl.createPlacement);
router.get("/placements",auth, placementCtrl.getPlacements);
router.get("/placements/:id",auth, placementCtrl.getPlacementById);
router.put("/placements/:id",authAdmin, placementCtrl.updatePlacement);
router.delete("/placements/:id",authAdmin, placementCtrl.deletePlacement);

module.exports = router;
