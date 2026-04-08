import cron from 'node-cron';

const backendUrl = process.env.BACKEND_INTERNAL_URL ?? 'http://backend:3000';

async function triggerPriceUpdate(): Promise<void> {
  try {
    const response = await fetch(`${backendUrl}/internal/suppliers/update`, {
      method: 'POST'
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    console.log('[worker] supplier prices updated');
  } catch (error) {
    console.error('[worker] supplier price update failed', error);
  }
}

void triggerPriceUpdate();

cron.schedule(
  '0 2 * * *',
  () => {
    void triggerPriceUpdate();
  },
  { timezone: 'Europe/Bucharest' }
);

console.log('[worker] scheduler active');
