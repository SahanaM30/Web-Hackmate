const express = require('express');
const Team = require('../models/Team');
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

// Create team
router.post('/', protect, async (req, res) => {
  const { teamName, description, hackathon } = req.body;
  const newTeam = new Team({
    teamName,
    description,
    hackathon,
    members: [req.user.userId]
  });
  await newTeam.save();
  res.json(newTeam);
});

// Get all teams (for discovery/joining)
router.get('/', protect, async (req, res) => {
  const teams = await Team.find().populate('members', 'name skills bio');
  res.json(teams);
});

// Request to join team
router.post('/:id/join', protect, async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ msg: 'Team not found' });
  if (team.members.includes(req.user.userId)) {
    return res.status(400).json({ msg: 'Already a member' });
  }
  team.members.push(req.user.userId);
  await team.save();
  res.json(team);
});

// Leave team
router.post('/:id/leave', protect, async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ msg: 'Team not found' });
  team.members = team.members.filter(
    (member) => member.toString() !== req.user.userId
  );
  await team.save();
  res.json(team);
});

module.exports = router;
