const user = require("../models/user");

exports.error1 = (req, res, next) => {
    res.status(404).render('404', {
        pageTitle: 'Page Not Found', currentPage: '404',
        isLoogedIn: req.isLoogedIn,
        user: req.session.user,
    });
};