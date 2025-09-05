const authorize = require('./auth').authorize;

// Middleware for super admin only
exports.superAdminOnly = authorize('super_admin');

// Middleware for admin and super admin
exports.adminAndSuperAdmin = authorize('admin', 'super_admin');

// Middleware for candidates
exports.candidateOnly = authorize('candidate');
