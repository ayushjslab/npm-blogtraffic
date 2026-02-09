"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBlogTrafficHandler = void 0;
const crypto_1 = require("crypto");
const createBlogTrafficHandler = (config) => {
    return async (req, res) => {
        // 1. Handle CORS
        const headers = {
            'Access-Control-Allow-Origin': 'https://blogtraffic.vercel.app',
            'Access-Control-Allow-Methods': 'POST,PATCH,DELETE,OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-blog-signature, x-timestamp, x-blogtraffic-event',
        };
        const method = req.method || 'POST';
        if (method === 'OPTIONS') {
            if (res?.writeHead) {
                res.writeHead(204, headers);
                res.end();
            }
            return { status: 204, message: 'CORS Preflight Success', headers };
        }
        // 2. Extract Body, Signature, and Headers (Normalize to lowercase keys manually for robustness)
        const rawHeaders = req.headers || {};
        const reqHeaders = {};
        Object.keys(rawHeaders).forEach(key => {
            reqHeaders[key.toLowerCase()] = rawHeaders[key];
        });
        const signatureHeader = (reqHeaders['x-blog-signature'] || reqHeaders['x-blogtraffic-signature']);
        const timestamp = reqHeaders['x-timestamp'];
        const authHeader = reqHeaders['authorization'];
        // Automatic event detection to match blogtraffic.vercel.app sender (Method + Header fallback)
        let event = reqHeaders['x-blogtraffic-event'];
        if (!event) {
            const m = method.toUpperCase();
            if (m === 'POST')
                event = 'onPublish';
            else if (m === 'PATCH' || m === 'PUT')
                event = 'onUpdate';
            else if (m === 'DELETE')
                event = 'onDelete';
        }
        let body;
        try {
            body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
        }
        catch (e) {
            return { status: 400, message: 'Invalid JSON body', headers };
        }
        // 3. Security Checks
        // API Token Validation
        if (config.apiToken) {
            const apiToken = authHeader?.replace('Bearer ', '').trim();
            if (apiToken !== config.apiToken) {
                return { status: 401, message: 'Invalid API token', headers };
            }
        }
        // Timestamp Validation (5 minute window)
        if (timestamp) {
            const now = Date.now();
            const requestTime = Number(timestamp);
            if (isNaN(requestTime) || Math.abs(now - requestTime) > 5 * 60 * 1000) {
                return { status: 401, message: 'Request expired or invalid timestamp', headers };
            }
        }
        if (!signatureHeader || !event) {
            return { status: 401, message: 'Missing signature or event header', headers };
        }
        // 4. Verify Signature
        const payloadString = JSON.stringify(body);
        const dataToSign = timestamp ? payloadString + timestamp : payloadString;
        const expectedSignature = (0, crypto_1.createHmac)('sha256', config.secret)
            .update(dataToSign)
            .digest('hex');
        const receivedSignature = signatureHeader.replace('sha256=', '');
        try {
            const expectedBuffer = Buffer.from(expectedSignature);
            const receivedBuffer = Buffer.from(receivedSignature);
            if (expectedBuffer.length !== receivedBuffer.length || !(0, crypto_1.timingSafeEqual)(expectedBuffer, receivedBuffer)) {
                return { status: 403, message: 'Invalid signature', headers };
            }
        }
        catch (e) {
            return { status: 403, message: 'Invalid signature', headers };
        }
        // 5. Handle Events
        try {
            const payload = body;
            switch (event) {
                case 'onPublish':
                    if (config.onPublish)
                        await config.onPublish(payload);
                    break;
                case 'onUpdate':
                    if (config.onUpdate)
                        await config.onUpdate(payload);
                    break;
                case 'onDelete':
                    if (config.onDelete)
                        await config.onDelete(payload);
                    break;
                default:
                    return { status: 400, message: `Unknown event type: ${event}`, headers };
            }
            return { status: 200, message: 'Event handled successfully', headers };
        }
        catch (error) {
            console.error(`[BlogTraffic SDK] Error handling ${event}:`, error);
            return { status: 500, message: error.message || 'Internal Server Error', headers };
        }
    };
};
exports.createBlogTrafficHandler = createBlogTrafficHandler;
//# sourceMappingURL=webhook.js.map