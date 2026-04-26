#!/usr/bin/env node

/**
 * Standalone keep-alive script for Render services
 * This can be run independently or scheduled with external cron services
 */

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
    const startTime = Date.now();

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Render-KeepAlive/1.0)',
        'Accept': 'application/json',
      },
      signal: AbortSignal.timeout(10000), // 10 second timeout
    });

    const endTime = Date.now();
    const responseTime = endTime - startTime;

    if (response.ok) {
      console.log(`✅ ${url} - Status: ${response.status} (${responseTime}ms)`);
      return { success: true, url, status: response.status, responseTime };
    } else {
      console.log(`⚠️  ${url} - Status: ${response.status} (${responseTime}ms)`);
      return { success: false, url, status: response.status, responseTime };
    }
  } catch (error) {
    console.error(`❌ ${url} - Error: ${error.message}`);
    return { success: false, url, error: error.message };
  }
}

/**
 * Main function to ping all services
 */
async function main() {
  console.log('🔄 Render Keep-Alive Script Started');
  console.log(`📅 ${new Date().toISOString()}`);
  console.log(`📍 Pinging ${SERVICES_TO_KEEP_ALIVE.length} service(s)...`);
  console.log('');

  const results = await Promise.allSettled(
    SERVICES_TO_KEEP_ALIVE.map(url => pingService(url))
  );

  console.log('');
  console.log('📊 Results Summary:');

  const successful = results.filter(r => r.status === 'fulfilled' && r.value.success);
  const failed = results.filter(r => r.status === 'rejected' || (r.status === 'fulfilled' && !r.value.success));

  console.log(`✅ Successful: ${successful.length}/${results.length}`);
  console.log(`❌ Failed: ${failed.length}/${results.length}`);

  if (successful.length > 0) {
    const avgResponseTime = successful
      .filter(r => r.status === 'fulfilled' && r.value.responseTime)
      .reduce((sum, r) => sum + r.value.responseTime, 0) / successful.length;

    console.log(`⏱️  Avg Response Time: ${Math.round(avgResponseTime)}ms`);
  }

  console.log('');
  console.log('✨ Keep-alive cycle complete!');

  // Exit with appropriate code
  process.exit(failed.length > 0 ? 1 : 0);
}

// Run the script
main().catch(error => {
  console.error('💥 Fatal error:', error);
  process.exit(1);
});
