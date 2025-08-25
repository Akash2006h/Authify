import prisma from "../prisma.js";
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.delete({
            where: {id: parseInt(id) },
        })
        res.status(200).json({message: "User Delete Succesfully", user})

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
