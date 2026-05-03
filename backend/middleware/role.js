const authorize = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({
        success: false,
        message: `Only ${role}s can access this route`,
      });
    }
    next();
  };
};

export default authorize;
