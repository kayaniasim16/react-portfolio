const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authController = require('../controllers/authController');

router.route('/')
  .get(authController.requireSignin, authController.adminOnly, userController.list)
  .post(userController.create)
  .delete(authController.requireSignin, authController.adminOnly, userController.removeAll);

router.route('/:userId')
  .get(authController.requireSignin, authController.adminOnly, userController.read)
  .put(authController.requireSignin, authController.adminOnly, userController.update)
  .delete(authController.requireSignin, authController.adminOnly, userController.remove);

router.param('userId', userController.userByID);

module.exports = router;
