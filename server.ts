import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("covenant_connect.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT,
    dob DATE,
    location TEXT,
    salvation_testimony TEXT,
    church_name TEXT,
    pastor_name TEXT,
    pastor_contact TEXT,
    payment_status TEXT DEFAULT 'pending', -- pending, verified, failed
    verification_status TEXT DEFAULT 'pending', -- pending, pastoral_confirmed, admin_approved, rejected
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  );
`);

// Seed admin if not exists
const adminCount = db.prepare("SELECT count(*) as count FROM admins").get() as { count: number };
if (adminCount.count === 0) {
  db.prepare("INSERT INTO admins (username, password) VALUES (?, ?)").run("admin", "admin123");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/admin/login", (req, res) => {
    const { username, password } = req.body;
    const admin = db.prepare("SELECT * FROM admins WHERE username = ? AND password = ?").get(username, password) as any;
    
    if (admin) {
      res.json({ success: true, token: "mock-admin-token" });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  app.patch("/api/admin/password", (req, res) => {
    const { username, oldPassword, newPassword } = req.body;
    const admin = db.prepare("SELECT * FROM admins WHERE username = ? AND password = ?").get(username, oldPassword) as any;
    
    if (admin) {
      db.prepare("UPDATE admins SET password = ? WHERE username = ?").run(newPassword, username);
      res.json({ success: true, message: "Password updated successfully" });
    } else {
      res.status(401).json({ success: false, message: "Invalid old password" });
    }
  });

  // API Routes
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    try {
      db.prepare("INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)").run(name, email, subject, message);
      res.json({ success: true, message: "Message received" });
    } catch (error) {
      res.status(500).json({ success: false, message: "Failed to save message" });
    }
  });

  app.get("/api/contacts", (req, res) => {
    const contacts = db.prepare("SELECT * FROM contacts ORDER BY created_at DESC").all();
    res.json(contacts);
  });

  app.get("/api/stats", (req, res) => {
    const totalApps = db.prepare("SELECT count(*) as count FROM applications").get() as { count: number };
    const approvedApps = db.prepare("SELECT count(*) as count FROM applications WHERE verification_status = 'admin_approved'").get() as { count: number };
    const pendingPayments = db.prepare("SELECT count(*) as count FROM applications WHERE payment_status = 'pending'").get() as { count: number };
    const totalMessages = db.prepare("SELECT count(*) as count FROM contacts").get() as { count: number };
    
    res.json({
      totalApplications: totalApps.count,
      approvalRate: totalApps.count > 0 ? (approvedApps.count / totalApps.count) * 100 : 0,
      pendingPayments: pendingPayments.count,
      totalMessages: totalMessages.count,
      genderRatio: { male: 45, female: 55 } // Mocked for now
    });
  });

  app.get("/api/applications", (req, res) => {
    const apps = db.prepare("SELECT * FROM applications ORDER BY created_at DESC").all();
    res.json(apps);
  });

  app.post("/api/applications/sync", (req, res) => {
    // Mocking Google Form Sync
    const mockData = [
      {
        full_name: "John Doe",
        email: `john${Date.now()}@example.com`,
        phone: "08012345678",
        church_name: "Redeemed Christian Church",
        pastor_name: "Pastor Enoch",
        location: "Lagos, Nigeria"
      }
    ];

    const insert = db.prepare(`
      INSERT OR IGNORE INTO applications (full_name, email, phone, church_name, pastor_name, location)
      VALUES (@full_name, @email, @phone, @church_name, @pastor_name, @location)
    `);

    const transaction = db.transaction((data) => {
      for (const item of data) insert.run(item);
    });

    transaction(mockData);
    res.json({ message: "Sync successful", count: mockData.length });
  });

  app.patch("/api/applications/:id/status", (req, res) => {
    const { id } = req.params;
    const { payment_status, verification_status } = req.body;

    if (payment_status) {
      db.prepare("UPDATE applications SET payment_status = ? WHERE id = ?").run(payment_status, id);
    }
    if (verification_status) {
      db.prepare("UPDATE applications SET verification_status = ? WHERE id = ?").run(verification_status, id);
    }

    res.json({ message: "Updated successfully" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
