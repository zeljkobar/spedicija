import cors from "cors";
import express from "express";

import adminRoutes from "./routes/admin.routes.js";
import authRoutes from "./routes/auth.routes.js";
import companiesRoutes from "./routes/companies.routes.js";
import costsRoutes from "./routes/costs.routes.js";
import invoicePaymentsRoutes from "./routes/invoicePayments.routes.js";
import invoicesRoutes from "./routes/invoices.routes.js";
import lookupsRoutes from "./routes/lookups.routes.js";
import positionsRoutes from "./routes/positions.routes.js";
import reportsRoutes from "./routes/reports.routes.js";
import teamRoutes from "./routes/team.routes.js";
import { requireAuth } from "./middleware/auth.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";

export const app = express();

app.use(cors({ origin: "https://spedicija.summasummarum.me", credentials: true }));
app.use(express.json());
app.disable("x-powered-by");

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "API radi" });
});

app.use("/api/auth", authRoutes);
app.use("/api", requireAuth);
app.use("/api/admin", adminRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/companies", companiesRoutes);
app.use("/api/lookups", lookupsRoutes);
app.use("/api/positions", positionsRoutes);
app.use("/api", invoicePaymentsRoutes);
app.use("/api/invoices", invoicesRoutes);
app.use("/api/costs", costsRoutes);
app.use("/api/reports", reportsRoutes);

app.use(notFound);
app.use(errorHandler);
