async function testBackend() {
    console.log('🧪 Testing Giga AI Backend...\n');
    
    try {
        // Test 1: Health check
        console.log('1️⃣ Testing health endpoint...');
        const healthResponse = await fetch('http://localhost:5000/api/health');
        const healthData = await healthResponse.json();
        console.log('✅ Health check:', healthData);
        
        // Test 2: Chat endpoint
        console.log('\n2️⃣ Testing chat endpoint...');
        const chatResponse = await fetch('http://localhost:5000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt: 'What is AI?',
                model: 'deepseek-v3'
            })
        });
        
        if (chatResponse.ok) {
            const chatData = await chatResponse.json();
            console.log('✅ Chat response received:');
            console.log(`   Model: ${chatData.model}`);
            console.log(`   Tokens: ${chatData.usage.tokens}`);
            console.log(`   Response length: ${chatData.response.length} characters`);
            console.log(`   Response preview: ${chatData.response.substring(0, 200)}...`);
            console.log(`   Success: ${chatData.success}`);
        } else {
            const errorText = await chatResponse.text();
            console.log('❌ Chat request failed:', chatResponse.status, errorText);
        }
        
    } catch (error) {
        console.log('❌ Test failed:', error.message);
    }
}

testBackend();