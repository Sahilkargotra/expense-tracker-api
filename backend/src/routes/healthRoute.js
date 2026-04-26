import express from "express";

const router = express.Router();

// Health check endpoint for cron jobs
router.get("/", async (req, res) => {
  try {
    // Simple health check - return 200 OK
    res.status(200).json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      service: "expense-tracker-api",
      message: "Service is running and healthy"
    });
  } catch (error) {
    res.status(500).json({
      status: "unhealthy",
      timestamp: new Date().toISOString(),
      error: error.message
    });
  }
});

export default router;
