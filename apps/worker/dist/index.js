"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_cron_1 = __importDefault(require("node-cron"));
const backendUrl = process.env.BACKEND_INTERNAL_URL ?? 'http://backend:3000';
async function triggerPriceUpdate() {
    try {
        const response = await fetch(`${backendUrl}/internal/suppliers/update`, {
            method: 'POST'
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        console.log('[worker] supplier prices updated');
    }
    catch (error) {
        console.error('[worker] supplier price update failed', error);
    }
}
void triggerPriceUpdate();
node_cron_1.default.schedule('0 2 * * *', () => {
    void triggerPriceUpdate();
}, { timezone: 'Europe/Bucharest' });
console.log('[worker] scheduler active');
