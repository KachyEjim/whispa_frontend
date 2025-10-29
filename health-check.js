const axios = require('axios');

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001/api';
const HEALTH_URL = BACKEND_URL.replace(/\/api$/, '') + '/health';

function checkHealth() {
  axios
    .get(HEALTH_URL)
    .then((res) => {
      console.log(`[${new Date().toISOString()}] Health:`, res.data);
    })
    .catch((err) => {
      console.error(
        `[${new Date().toISOString()}] Health check failed:`,
        err.message,
      );
    });
}

checkHealth();
setInterval(checkHealth, 30000);
