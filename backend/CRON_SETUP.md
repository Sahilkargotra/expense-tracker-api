# Render Server Keep-Alive Setup

This setup keeps your Render server from spinning down by automatically pinging it every 14 minutes.

## 🎯 What This Does

- **Keeps your Render service active**: Pings your API every 14 minutes
- **Prevents cold starts**: Your app will always be ready to respond
- **Health monitoring**: Checks if your service is running properly

## 🔧 Two Ways to Use

### Option 1: Built-in Cron Job (Automatic)

The cron job runs automatically when you start your server:

```bash
npm start
# or
npm run dev
```

The cron job will:
- Run every 14 minutes
- Ping your health endpoint
- Log the results

### Option 2: Standalone Script (Manual)

You can also run the keep-alive script independently:

```bash
npm run keep-alive
# or
npm run cron
```

## 🌐 External Cron Services (Recommended)

For more reliable pings, use external cron services:

### 1. **Cron-Job.org** (Free)
- Website: https://cron-job.org
- Set up a job to ping: `https://expense-tracker-api-thsx.onrender.com/api/health`
- Schedule: Every 14 minutes
- This ensures your service stays awake even if your main server crashes

### 2. **EasyCron** (Free tier available)
- Website: https://www.easycron.com
- Similar setup to cron-job.org

### 3. **GitHub Actions** (Free & Reliable)

Create `.github/workflows/keep-alive.yml`:

```yaml
name: Keep Render Server Alive

on:
  schedule:
    # Runs every 14 minutes
    - cron: '*/14 * * * *'
  workflow_dispatch: # Allow manual triggering

jobs:
  ping-render:
    runs-on: ubuntu-latest
    steps:
      - name: Ping Render service
        run: |
          curl -X GET https://expense-tracker-api-thsx.onrender.com/api/health
          echo "Service pinged successfully"
```

## 📊 Monitoring

Check your server logs to see the cron job working:

```
🚀 Starting Render keep-alive cron job...
✅ Cron job scheduled to run every 14 minutes
🔄 Starting keep-alive ping cycle...
✅ Successfully pinged: https://expense-tracker-api-thsx.onrender.com/api/health
📊 Ping cycle complete: 1 successful, 0 failed
```

## 🔍 Health Check Endpoint

The cron job pings: `/api/health`

Response:
```json
{
  "status": "healthy",
  "timestamp": "2025-04-25T14:30:00.000Z",
  "service": "expense-tracker-api",
  "message": "Service is running and healthy"
}
```

## ⚙️ Configuration

To modify the ping interval or add more services, edit:

- **Built-in cron**: `src/services/cronService.js`
- **Standalone script**: `scripts/keepAlive.js`

Change the interval:
```javascript
// In cronService.js, change from:
cron.schedule('*/14 * * * *', () => {
// To different intervals:
// '*/10 * * * *' = Every 10 minutes
// '0 */1 * * *' = Every hour
// '0 9-17 * * 1-5' = Every hour from 9 AM to 5 PM, weekdays
```

## 🚀 Deployment

1. **Deploy your updated code** to Render
2. **Test the health endpoint**: `curl https://expense-tracker-api-thsx.onrender.com/api/health`
3. **Set up external cron** (cron-job.org or GitHub Actions)
4. **Monitor your logs** to confirm it's working

## 📈 Benefits

✅ **No more cold starts** - Your app responds instantly
✅ **Better user experience** - No waiting for server wake-up
✅ **Reliable uptime** - External cron ensures it stays alive
✅ **Free to use** - No additional costs

## 🛠️ Troubleshooting

If the cron job isn't working:

1. **Check server logs** for cron-related messages
2. **Test health endpoint manually**: `curl https://expense-tracker-api-thsx.onrender.com/api/health`
3. **Verify Render service is running**
4. **Check if node-cron is installed**: `npm list node-cron`
5. **Run manual ping**: `npm run keep-alive`

## 📝 Notes

- Render free tier spins down after 15 minutes of inactivity
- The 14-minute interval ensures it never goes to sleep
- External cron services are more reliable than built-in cron
- The health endpoint is lightweight and won't consume significant resources
