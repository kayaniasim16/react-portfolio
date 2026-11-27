const express = require('express');
const router = express.Router();
const qualificationController = require('../controllers/qualificationController');
const authController = require('../controllers/authController');

router.route('/')
  .get(qualificationController.getQualifications)
  .post(authController.requireSignin, authController.adminOnly, qualificationController.createQualification)
  .delete(authController.requireSignin, authController.adminOnly, qualificationController.deleteAllQualifications);
router.route('/:id')
  .get(qualificationController.getQualificationById)
  .put(authController.requireSignin, authController.adminOnly, qualificationController.updateQualification)
  .delete(authController.requireSignin, authController.adminOnly, qualificationController.deleteQualification);

module.exports = router;
