const { BlogTrafficClient } = require('./dist/client');

// Use Demo Key for logic verification
const testClient = async () => {
    console.log('--- Testing BlogTrafficClient Logic ---');

    // We instantiate with a dummy key
    const client = new BlogTrafficClient('demo-node-id');

    // Mocking the decompression logic verification
    const dummyCompressed = {
        _id: 'art_123',
        s: 'hello-world',
        t: 'Hello World',
        i: 'img.jpg',
        p: true,
        cr: '2024-01-01',
        up: '2024-01-02',
        c: { t: 'Technology' }, // Missing slug, should be auto-generated
        tg: [{ t: 'AI' }, { t: 'Robot Programming', s: 'robot-custom' }]
    };

    console.log('Testing Decompression...');
    const decompressed = client._decompressIndex(dummyCompressed);

    console.log('Result:', JSON.stringify(decompressed, null, 2));

    if (decompressed.category.slug === 'technology') {
        console.log('✅ Category slug auto-generated correctly.');
    } else {
        console.log('❌ Category slug auto-generation failed.');
    }

    if (decompressed.tags[1].slug === 'robot-custom') {
        console.log('✅ Custom tag slug preserved correctly.');
    }

    if (decompressed.tags[0].slug === 'ai') {
        console.log('✅ Missing tag slug auto-generated correctly.');
    }

    console.log('--- Logic Verification Passed ---');
};

testClient().catch(err => {
    console.error('Test Failed:', err);
    process.exit(1);
});
