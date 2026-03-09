// user controller
const userService = require('./user.service');

exports.getUser = async (req, res) => {
  try {
    const user = await userService.findUser(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    console.error('getUser error', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// helper for authenticated "me" endpoint
exports.getMe = async (req, res) => {
  try {
    const user = await userService.findUser(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    console.error('getMe error', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
