import { Router } from "express";
import { createTask, getAllTask, getTaskById, deleteTask, updateTask } from "../controller/task.controller";

const router = Router()

router.get('/tasks', getAllTask)
router.get('/task/:id', getTaskById)
router.post('/task', createTask)
router.put('/task/:id', updateTask)
router.delete('/task/:id', deleteTask)

export default router