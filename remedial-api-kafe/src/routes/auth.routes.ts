import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";

const router = Router();
const repo = () => AppDataSource.getRepository(User);

router.post("/register", async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!email || password.length < 6) {
    res.status(400).json({ success: false, message: "Email wajib diisi dan password minimal 6 karakter." });
    return;
  }
  try {
    if (await repo().findOneBy({ email })) {
      res.status(409).json({ success: false, message: "Email sudah terdaftar." });
      return;
    }
    const user = await repo().save(repo().create({ email, password: await bcrypt.hash(password, 10) }));
    res.status(201).json({ success: true, message: "Registrasi berhasil.", data: { id: user.id, email: user.email } });
  } catch {
    res.status(500).json({ success: false, message: "Gagal mendaftarkan akun." });
  }
});

router.post("/login", async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!email || !password) {
    res.status(400).json({ success: false, message: "Email dan password wajib diisi." });
    return;
  }
  try {
    const user = await repo().findOneBy({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401).json({ success: false, message: "Email atau password salah." });
      return;
    }
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || "dev-secret-change-me", { expiresIn: "1d" });
    res.json({ success: true, message: "Login berhasil.", data: { token, user: { id: user.id, email: user.email } } });
  } catch {
    res.status(500).json({ success: false, message: "Terjadi kesalahan saat login." });
  }
});
export default router;
