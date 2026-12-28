const hanyaRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Akses ditolak. Anda bukan admin.'
      });
    }

    next();
  };
};

module.exports = hanyaRole;
