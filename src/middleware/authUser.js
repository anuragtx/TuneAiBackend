import jwt from 'jsonwebtoken'

const authUser = async (req, res, next) => {
    try {
        let token = req.headers.token;
        if (!token && req.headers.authorization) {
            // Accept Bearer token
            const parts = req.headers.authorization.split(' ');
            if (parts.length === 2 && parts[0] === 'Bearer') {
                token = parts[1];
            }
        }
        if (!token) {
            return res.json({ success: false, message: "Not Authorized. Login again" });
        }

        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        req.user = { id: token_decode.id }; // ✅ safe place
        next();
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: error.message });
    }
};

export default authUser;
