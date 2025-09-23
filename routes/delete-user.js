import  Router  from "express"
import deleted from "../controllers/delete-user.js"

const router = Router()

/**
 * @swagger
 * /profile/delete/{id}:
 *   delete:
 *     summary: Delete a user by ID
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
 *         description: User deleted successfully
 *       400:
 *         description: Missing or invalid ID
 *       404:
 *         description: User not found
 */

router.delete('/:id', deleted)

export default router