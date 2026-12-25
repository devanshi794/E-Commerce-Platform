const adminMiddleware = (req, res, next) => {

    console.log("req.user =", req.user);

    next();

};

export default adminMiddleware;