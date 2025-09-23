import  Router  from "express"
import read from "../controllers/read-user.js"

const router = Router()

/**
 * @swagger
 * /profile/{id}:
 *   get:
 *     summary: Get a user profile by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the user
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *       400:
 *         description: Missing or invalid ID
 *       404:
 *         description: User not found
 */

router.get('/:id', read)

export default router