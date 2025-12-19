import express from "express";
import { supabase } from "../supabase.js";

const router = express.Router();

// POST /api/scan
router.post("/", async (req, res) => {
  try {
    const { worker_id, scanner_id } = req.body;

    // 1. Validate request
    if (!worker_id || !scanner_id) {
      return res.status(400).json({ error: "Missing worker_id or scanner_id" });
    }

    // 2. Check if scanner is authorized
    const { data: scanner } = await supabase
      .from("scanners")
      .select("*")
      .eq("id", scanner_id)
      .eq("authorized", true)
      .single();

    if (!scanner) {
      return res.status(403).json({ error: "Unauthorized scanner" });
    }

    // 3. Check if worker exists
    const { data: worker } = await supabase
      .from("workers")
      .select("*")
      .eq("id", worker_id)
      .single();

    if (!worker) {
      return res.status(404).json({ error: "Worker not found" });
    }

    // 4. Check if worker already has attendance today
    const today = new Date().toISOString().split("T")[0];

    const { data: existing } = await supabase
      .from("attendance")
      .select("*")
      .eq("worker_id", worker_id)
      .eq("date", today)
      .single();

    // 5. If no attendance → check-in
    if (!existing) {
      await supabase.from("attendance").insert({
        worker_id,
        date: today,
        check_in: new Date(),
        status: "IN",
        scanner_id
      });
      return res.json({ message: "Checked in" });
    }

    // 6. If check-in exists but no check-out → check-out
    if (existing && !existing.check_out) {
      await supabase
        .from("attendance")
        .update({ check_out: new Date(), status: "OUT" })
        .eq("id", existing.id);
      return res.json({ message: "Checked out" });
    }

    // 7. Already checked out
    return res.status(400).json({ error: "Already checked out" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
