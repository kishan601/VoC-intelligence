import type { Express } from "express";
import { type Server } from "http";
import { api } from "@shared/routes";
import fs from "fs";
import path from "path";
import sqlite3 from "sqlite3";
import { exec } from "child_process";
import util from "util";

const execAsync = util.promisify(exec);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.reports.get.path, (req, res) => {
    let globalReport = "No report generated yet.";
    let weeklyReport = "No report generated yet.";
    try {
      if (fs.existsSync("Global_Action_Items.md")) {
        globalReport = fs.readFileSync("Global_Action_Items.md", "utf-8");
      }
      if (fs.existsSync("Weekly_Delta_Report.md")) {
        weeklyReport = fs.readFileSync("Weekly_Delta_Report.md", "utf-8");
      }
    } catch (e) {
      console.error(e);
    }
    res.json({ globalReport, weeklyReport });
  });

  app.get(api.reviews.list.path, (req, res) => {
    const dbPath = path.join(process.cwd(), "reviews_data.db");
    if (!fs.existsSync(dbPath)) {
      return res.json([]);
    }
    const db = new sqlite3.Database(dbPath);
    db.all("SELECT * FROM reviews ORDER BY created_at DESC", (err, rows) => {
      if (err) {
        res.status(500).json([]);
      } else {
        res.json(rows);
      }
      db.close();
    });
  });

  app.post(api.agent.run.path, async (req, res) => {
    try {
      const { stdout, stderr } = await execAsync("python main.py");
      res.json({ message: "Agent run completed", output: stdout + "\n" + stderr });
    } catch (e: any) {
      res.status(500).json({ message: "Agent run failed", output: e.message });
    }
  });

  return httpServer;
}