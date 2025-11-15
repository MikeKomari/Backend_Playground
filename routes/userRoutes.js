import express from "express";
import { PrismaClient } from "@prisma/client";
import { getModeForResolutionAtIndex } from "typescript";

const prisma = new PrismaClient();
const router = express.Router();

router.get("/", async (req, res) => {
	const users = await prisma.user.findMany();
	res.status(200).json(users);
});

router.post("/", async (req, res) => {
	const { name, email } = req.body;
	try {
		const user = await prisma.user.create({ data: { name, email } });
		res.json(user);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
});

export default router;
