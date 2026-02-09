"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogTrafficPublisher = void 0;
const axios_1 = __importDefault(require("axios"));
const crypto_1 = require("crypto");
class BlogTrafficPublisher {
    constructor(config) {
        this.secret = config.secret;
        this.apiToken = config.apiToken;
    }
    /**
     * Send a signed webhook to a target URL
     */
    async sendWebhook(targetUrl, event, payload) {
        const timestamp = Date.now().toString();
        const payloadString = JSON.stringify(payload);
        // Generate signature: HMAC-SHA256(payload + timestamp, secret)
        const signature = (0, crypto_1.createHmac)('sha256', this.secret)
            .update(payloadString + timestamp)
            .digest('hex');
        const headers = {
            'Content-Type': 'application/json',
            'X-Blog-Signature': `sha256=${signature}`,
            'X-Timestamp': timestamp,
            'x-blogtraffic-event': event,
        };
        if (this.apiToken) {
            headers['Authorization'] = `Bearer ${this.apiToken}`;
        }
        try {
            const response = await axios_1.default.post(targetUrl, payload, { headers });
            return {
                success: true,
                status: response.status,
                data: response.data
            };
        }
        catch (error) {
            return {
                success: false,
                status: error.response?.status || 500,
                message: error.response?.data?.message || error.message,
                error: error
            };
        }
    }
}
exports.BlogTrafficPublisher = BlogTrafficPublisher;
//# sourceMappingURL=publisher.js.map