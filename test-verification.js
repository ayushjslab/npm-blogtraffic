const { createHmac } = require('crypto');
const { createBlogTrafficHandler } = require('./dist/webhook');

// Simulate the USER'S SPECIFIC AXIOS SENDER Logic
const testHandler = async () => {
    const secret = 'test_secret';
    const apiToken = 'test_token';
    const payload = {
        blogId: '123',
        title: 'Test Blog Normalization',
        slug: 'test-normalization',
        content: 'Testing header capitalization...'
    };
    const body = JSON.stringify(payload);
    const timestamp = Date.now().toString();

    // Sign body + timestamp
    const signature = createHmac('sha256', secret).update(body + timestamp).digest('hex');

    const handler = createBlogTrafficHandler({
        secret,
        apiToken,
        onUpdate: (data) => console.log('✅ onUpdate triggered with:', data.title)
    });

    // Simulate EXACT headers from the user's axios snippet (Random case)
    const req = {
        method: 'PATCH', // Uses PATCH
        body: payload,
        headers: {
            'Authorization': `Bearer ${apiToken}`,
            'X-Blog-Signature': `sha256=${signature}`,
            'X-Timestamp': timestamp,
            'X-Blogtraffic-Event': 'onUpdate',
            'Idempotency-Key': '123',
            'Content-Type': 'application/json'
        }
    };

    console.log('Running User-Specific Header Test...');
    const result = await handler(req);
    console.log('Final Result:', JSON.stringify(result, null, 2));

    if (result.status === 200) {
        console.log('🚀 SDK Verification Passed: Case-insensitive headers resolved correctly.');
    } else {
        console.log('❌ SDK Verification Failed:', result.message);
        process.exit(1);
    }
};

testHandler();
