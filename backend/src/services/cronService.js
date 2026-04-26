// Cron service to keep Render server active
import cron from 'node-cron';

// List of URLs to ping (your Render service + optional backup services)
const SERVICES_TO_KEEP_ALIVE = [
  'https://expense-tracker-api-thsx.onrender.com/api/transactions/123', // Working endpoint
  // Add the health endpoint after you redeploy:
  // 'https://expense-tracker-api-thsx.onrender.com/api/health',
];

/**
 * Ping a service to keep it awake
 */
async function pingService(url) {
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Render-KeepAlive/1.0)',
      },
    });

    if (response.ok) {
      console.log(`✅ Successfully pinged: ${url}`);
      return true;
    } else {
      console.log(`⚠️  Service responded with status: ${response.status} for ${url}`);
      return false;
    }
  } catch (error) {
    console.error(`❌ Failed to ping ${url}:`, error.message);
    return false;
  }
}

/**
 * Ping all services to keep them awake
 */
async function pingAllServices() {
  console.log('🔄 Starting keep-alive ping cycle...');

  const results = await Promise.allSettled(
    SERVICES_TO_KEEP_ALIVE.map(url => pingService(url))
  );

  const successCount = results.filter(r => r.status === 'fulfilled' && r.value).length;
  const failCount = results.length - successCount;

  console.log(`📊 Ping cycle complete: ${successCount} successful, ${failCount} failed`);
}

/**
 * Start the cron job
 */
export function startKeepAliveCron() {
  console.log('🚀 Starting Render keep-alive cron job...');

  // Ping every 14 minutes (Render free tier spins down after 15 minutes of inactivity)
  cron.schedule('*/14 * * * *', () => {
    pingAllServices();
  });

  // Also run once on startup
  pingAllServices();

  console.log('✅ Cron job scheduled to run every 14 minutes');
  console.log('📍 Services being monitored:', SERVICES_TO_KEEP_ALIVE);
}

/**
 * Manual ping trigger (for testing)
 */
export async function triggerManualPing() {
  console.log('🔔 Manual ping triggered');
  await pingAllServices();
}
