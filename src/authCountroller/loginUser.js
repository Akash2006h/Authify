import prisma from "../prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if(!user) {
            return res.status(404).json({error: "User Not Found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(404).json({error: "Invalid Password"})
        };
        //Jwt generate
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        );
        
        res.status(200).json({message: "Login Succesfully",
            token,
        })


    } catch (error) {
        res.status(500).json({error: error.message})
    }
}