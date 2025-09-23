import  Router  from "express"
import create from "../controllers/create-user.js"

const router = Router()

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - age
 *             properties:
 *               name:
 *                 type: string
 *                 example: Adam
 *               email:
 *                 type: string
 *                 example: adam@mail.com
 *               age:
 *                 type: number
 *                 example: 23
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Invalid input data
 *       409:
 *         description: Name or Email already exists
 */

router.post('/', create)

export default router
