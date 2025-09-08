import User from "../model/userModel.js"

const deleted = async (req, res) => {
    const id = req.params.id
    try {
        if (!id) {
            return res.status(400).json({"Bad Request" : "Missing parameter (ID)"})
        }

        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(404).json({"Not Found" : "User not found"})
        }

        const deletedUser = await User.findByIdAndDelete(id)
        return res.status(200).json({
            "message" : "User deleted successfully",
            "deletedUser" : deletedUser
        })
    } catch (error) {
        return res.status(500).json({error : "Unexpected Internal Error Occurred"})
    }

}

export default deleted