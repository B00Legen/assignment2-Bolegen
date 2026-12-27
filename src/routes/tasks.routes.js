import express from "express";

const router = express.Router();

router.get("/", getAllTasks);
router.get("/:id", getTaskById);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id", patchTask);
router.delete("/:id", deleteTask);

export default router;
