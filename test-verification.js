const { createHmac } = require('crypto');
const { createBlogTrafficHandler } = require('./dist/webhook');

// Simulate a successful verification with full security
const testHandler = async () => {
    const secret = 'test_secret';
    const apiToken = 'test_token';
    const payload = { blogId: '123', title: 'Test Blog Industrial SDK' };
    const body = JSON.stringify(payload);
    const timestamp = Date.now().toString();

    // Sign body + timestamp
    const signature = createHmac('sha256', secret).update(body + timestamp).digest('hex');

    const handler = createBlogTrafficHandler({
        secret,
        apiToken,
        onPublish: (data) => console.log('✅ onPublish triggered with:', data.title)
    });

    const req = {
        method: 'POST',
        body: payload,
        headers: {
            'x-blog-signature': `sha256=${signature}`,
            'x-timestamp': timestamp,
            'authorization': `Bearer ${apiToken}`,
            'x-blogtraffic-event': 'onPublish'
        }
    };

    console.log('Running robust security test...');
    const result = await handler(req);
    console.log('Final Result:', JSON.stringify(result, null, 2));

    if (result.status === 200) {
        console.log('🚀 SDK Verification Passed: All security checks cleared.');
    } else {
        console.log('❌ SDK Verification Failed:', result.message);
        process.exit(1);
    }
};

testHandler();
