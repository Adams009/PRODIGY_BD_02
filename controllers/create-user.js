import User from '../model/userModel.js'

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
const create = async (req, res) => {
    try {

        const {name, email, age} = req.body

        if (!name || typeof name != 'string') {
            return res.status(400).json({"error": "Name must be a string and it must be provided"})
        }
        
        if (!email || typeof email != 'string') {
            return res.status(400).json({"error": "Email must be a string and it must be provided"})
        }
    
        if (age === undefined || typeof age != 'number' || age < 0 || Number.isNaN(age)) {
            return res.status(400).json({"error": "Age must be a number and it must be provided"})
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({"error": "Invalid email format"});
        }

        const existingUser = await User.findOne({ $or : [{name},{email}]})

        if (existingUser) {
            if (existingUser.name === name) {
                return res.status(409).json({ error: `Name already exists` });
            }
            if (existingUser.email === email) {
                return res.status(409).json({ error: `Email already exists` });
            }
        }

        const createdUser = await User.create({
            name,
            email,
            age,
        })

        // const createdUser = new User(user)
        // await createdUser.save()

        return res.status(201).json({
            'message' : "User created successfully",
            "user" : createdUser
        })

    } catch (error) {
        return res.status(500).json({
            error : "Unexpected Internal Error Occurred",
            "details" : error.message
        })
    }
}


export default create