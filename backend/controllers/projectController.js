const Project = require('../models/Project');

exports.getProjects = async (req, res) => {
  try { res.json(await Project.find()); }
  catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) { res.status(400).json({ message: 'Invalid project ID' }); }
};

exports.createProject = async (req, res) => {
  try { res.status(201).json(await Project.create(req.body)); }
  catch (error) { res.status(400).json({ message: error.message }); }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) { res.status(400).json({ message: error.message }); }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted successfully' });
  } catch (error) { res.status(400).json({ message: 'Invalid project ID' }); }
};

exports.deleteAllProjects = async (req, res) => {
  try {
    const result = await Project.deleteMany({});
    res.json({ message: 'All projects deleted', deletedCount: result.deletedCount });
  } catch (error) { res.status(500).json({ message: error.message }); }
};
