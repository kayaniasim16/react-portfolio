const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authController = require('../controllers/authController');

router.route('/')
  .get(contactController.getContacts)
  .post(contactController.createContact)
  .delete(authController.requireSignin, authController.adminOnly, contactController.deleteAllContacts);
router.route('/:id')
  .get(contactController.getContactById)
  .put(authController.requireSignin, authController.adminOnly, contactController.updateContact)
  .delete(authController.requireSignin, authController.adminOnly, contactController.deleteContact);

module.exports = router;
