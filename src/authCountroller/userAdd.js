import prisma from "../prisma.js";
import bcrypt from "bcrypt"
export const addUser = async(req, res) => {
    try {
        const {name, email, password } = req.body
        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
         
            data: {
             
             
               name,
               email,
               password: hashedPassword
             
             
             
              
              
            }

        });
        res.status(201).json({ message: "User created successfully", user });
        


    } catch (error) {
        res.status(500).json({error: error.message})
        
    }
} 