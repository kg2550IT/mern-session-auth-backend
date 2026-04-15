import User from "../Models/userModel.js";
import bcrypt from "bcryptjs";

export const registerController = async (req, res) => {

    const { email, password } = req.body;

    const trimmedEmail = email?.trim();
    const trimmedPassword = password?.trim();

    if (!trimmedEmail || !trimmedPassword) {
        return res.status(400).json({ error: "Email and password required" });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
        return res.status(400).json({ error: "Invalid email format" });
    }

    // Password strength validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(trimmedPassword)) {
        return res.status(400).json({ error: "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one number" });
    }

    try {
        const existingUser = await User.findOne({ email: trimmedEmail });
        if (existingUser) return res.status(400).json({ error: "Email already exists" });

        const hashed = await bcrypt.hash(trimmedPassword, 12);
        const user = await User.create({ email, password: hashed })

        res.status(201).json({ message: "User created", user: user.email });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" })
    }
}