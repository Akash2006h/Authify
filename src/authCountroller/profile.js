import prisma from "../prisma.js";

export const getProfile = async(req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {id: parseInt(req.userId)},
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
            },
        });

        if(!user){
            return res.status(404).send({message: "User Not Found"})
        }
        res.status(200).send({message: "Profile Fetched Successfully", user })
    } catch (error) {
        res.status(500).json({error: error.message})
        
    }
};

