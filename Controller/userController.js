import userModel from "../Model/userModel.js"

export const createUserController = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Missing required fields" });
        }
        
        const response = await userModel.createUser(name, email, password);
        res.status(201).json({
            message: "User created successfully",
            userId: response
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to create user" });
    }
};