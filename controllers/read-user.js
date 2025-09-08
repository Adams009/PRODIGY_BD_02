import User from "../model/userModel.js"

const read = async (req, res) => {
    const id = req.params.id
    try {
        if (!id) {
            return res.status(400).json({"Bad Request" : "Missing parameter (ID)"})
        }

        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(404).json({"Not Found" : "User not found"})
        }

        return res.status(200).json(existingUser)

        } catch  (error){
            return res.status(500).json({error : "Unexpected Internal Error Occurred"})
        }
}

export default read