import  Router  from "express"
import  update  from '../controllers/update-user.js'

const router = Router()

/**
 * @swagger
 * /profile/update/{id}:
 *   patch:
 *     summary: Update user info
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Adam Updated
 *               email:
 *                 type: string
 *                 example: adam.updated@mail.com
 *               age:
 *                 type: number
 *                 example: 24
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Invalid input or no data provided
 *       404:
 *         description: User not found
 *       409:
 *         description: Name or Email already exists
 */

router.patch('/:id', update)

export default router