import User from "../Models/userModel.js";
import bcrypt from 'bcryptjs';

export const loginContoller = async (req, res) => {
    const { email, password } = req.body;

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    try {
        const user = await User.findOne({ email: trimmedEmail })
        if (!user) return res.status(400).json({ message: "Invalid Credential" });

        const isPasswordValid = await bcrypt.compare(trimmedPassword, user.password);
        if (!isPasswordValid) return res.status(400).json({ message: "Invalid Credentials" });

        req.session.regenerate((err) => {
            if (err) {
                console.error("Session regeneration error:", err);
                return res.status(500).json({ error: "Internal server error" });
            }

            req.session.user = {
                id: user._id.toString(),
                email: user.email,
                role: user.role || "user", // Default role if not set
            };
            /*
                When you assign req.session.user = { ... }, it marks the session as "modified."
                At the end of the request (after res.json() or res.status()), the session middleware automatically saves the entire req.session object to the MongoDB store (via connect-mongo).
                This happens in the background, so you don't see a req.session.save() call.
           */
            res.status(200).json({
                message: "Logged in successfully",
                user: req.session.user,
            });
        });
        /* If an attacker sets an old session ID before login, regeneration creates a new session ID after login, making the old one useless. The attacker can't access or use the old ID anymore*/
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
}