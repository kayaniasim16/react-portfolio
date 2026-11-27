const Qualification = require('../models/Qualification');

exports.getQualifications = async (req, res) => {
  try { res.json(await Qualification.find()); }
  catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getQualificationById = async (req, res) => {
  try {
    const qualification = await Qualification.findById(req.params.id);
    if (!qualification) return res.status(404).json({ message: 'Qualification not found' });
    res.json(qualification);
  } catch (error) { res.status(400).json({ message: 'Invalid qualification ID' }); }
};

exports.createQualification = async (req, res) => {
  try { res.status(201).json(await Qualification.create(req.body)); }
  catch (error) { res.status(400).json({ message: error.message }); }
};

exports.updateQualification = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!qualification) return res.status(404).json({ message: 'Qualification not found' });
    res.json(qualification);
  } catch (error) { res.status(400).json({ message: error.message }); }
};

exports.deleteQualification = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndDelete(req.params.id);
    if (!qualification) return res.status(404).json({ message: 'Qualification not found' });
    res.json({ message: 'Qualification deleted successfully' });
  } catch (error) { res.status(400).json({ message: 'Invalid qualification ID' }); }
};

exports.deleteAllQualifications = async (req, res) => {
  try {
    const result = await Qualification.deleteMany({});
    res.json({ message: 'All qualifications deleted', deletedCount: result.deletedCount });
  } catch (error) { res.status(500).json({ message: error.message }); }
};
