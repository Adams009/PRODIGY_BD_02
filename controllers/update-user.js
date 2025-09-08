import User from "../model/userModel.js"

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
const update = async (req, res) => {
    const id = req.params.id
    try {
        if (!id) {
            return res.status(400).json({"error" : "Missing parameter (ID)"})
        }

        const existingUser = await User.findById(id)
        if (!existingUser) {
            return res.status(404).json({"error" : "User not found"})
        } 

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({"error": "No data provided for update"});
        }

        const {name, email, age} = req.body

        if (name && typeof name != 'string') {
            return res.status(400).json({"error": "Name must be a string"})
        }
        
        if (email && typeof email != 'string') {
            return res.status(400).json({"error": "Email must be a string"})
        }
    
        if (age !== undefined && (typeof age !== 'number' || age < 0 || Number.isNaN(age)))  {
             return res.status(400).json({"error": "Age must be a number"})
        }

        if (email && !isValidEmail(email)) {
            return res.status(400).json({"error": "Invalid email format"});
        }

        const dataToUpdate = []
        if (name) dataToUpdate.push({name})
        if (email) dataToUpdate.push({email})

        if (dataToUpdate.length > 0) {
            const existingUpdate = await User.findOne({ 
                $or : dataToUpdate,
                _id: { $ne: id }    
            })
            if (existingUpdate) {
                if (existingUpdate.name === name) {
                    return res.status(409).json({ error: `Name already exists` });
                }
                if (existingUpdate.email === email) {
                    return res.status(409).json({ error: `Email already exists` });
                }
            }
        }


        let newUpdate = {}
        if (name) newUpdate.name = name
        if (email) newUpdate.email = email
        if (age !== undefined) newUpdate.age = age

        const updatedUser = await User.findByIdAndUpdate(id, newUpdate, 
            {   
                new: true ,
                runValidators: true
            }
        )


        return res.status(200).json({
            "message" : "User updated successfully",
            "user" : updatedUser
        })

    } catch (error) {
        return res.status(500).json({
            "error" : "Unexpected Internal Error Occurred",
            "details": error.message
        })
    }
}


export default update