
import { Router } from "express";
import prisma from "../prisma/client.js";

const router = Router();

// GET /api/threads — return all threads
router.get("/", async (req, res, next) => {
  try {
    const threads = await prisma.thread.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(threads);
  } catch (error) {
    next(error);
  }
});

// POST /api/threads — create a new thread
router.post("/", async (req, res, next) => {
  try {
    const thread = await prisma.thread.create({
      data: {
        title: req.body.title,
        body: req.body.body,
      },
    });

    res.status(201).json(thread);
  } catch (error) {
    next(error);
  }
});

// PUT /api/threads/:id — update a thread
router.put("/:id", async (req, res, next) => {
  try {
    const thread = await prisma.thread.update({
      where: {
        id: parseInt(req.params.id),
      },
      data: {
        title: req.body.title,
        body: req.body.body,
      },
    });

    res.status(200).json(thread);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/threads/:id — delete a thread
router.delete("/:id", async (req, res, next) => {
  try {
    const thread = await prisma.thread.delete({
      where: {
        id: parseInt(req.params.id),
      },
    });

    res.status(200).json(thread);
  } catch (error) {
    next(error);
  }
});

export default router;
