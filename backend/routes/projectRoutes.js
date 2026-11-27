const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const authController = require('../controllers/authController');

router.route('/')
  .get(projectController.getProjects)
  .post(authController.requireSignin, authController.adminOnly, projectController.createProject)
  .delete(authController.requireSignin, authController.adminOnly, projectController.deleteAllProjects);
router.route('/:id')
  .get(projectController.getProjectById)
  .put(authController.requireSignin, authController.adminOnly, projectController.updateProject)
  .delete(authController.requireSignin, authController.adminOnly, projectController.deleteProject);

module.exports = router;
