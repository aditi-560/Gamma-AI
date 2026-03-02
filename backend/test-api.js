/**
 * Quick API Test Script
 * Run with: node test-api.js
 */

const testAPI = async () => {
  console.log('🧪 Testing Backend API...\n');

  // Test 1: Health Check
  console.log('1️⃣ Testing Health Endpoint...');
  try {
    const healthResponse = await fetch('http://localhost:5000/api/health');
    const healthData = await healthResponse.json();
    console.log('✅ Health Check:', healthData);
  } catch (error) {
    console.error('❌ Health Check Failed:', error.message);
    console.log('💡 Make sure backend is running: npm run dev');
    return;
  }

  // Test 2: Conversation Endpoint
  console.log('\n2️⃣ Testing Conversation Endpoint...');
  try {
    const conversationResponse = await fetch('http://localhost:5000/api/conversation/start', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'Hello!',
        imageDescription: 'A cute puppy with big eyes'
      })
    });

    const conversationData = await conversationResponse.json();
    console.log('✅ Conversation Response:', conversationData);
    
    if (conversationData.message && conversationData.status) {
      console.log('\n🎉 All tests passed! Backend is working correctly.');
    } else {
      console.log('\n⚠️ Response format unexpected:', conversationData);
    }
  } catch (error) {
    console.error('❌ Conversation Test Failed:', error.message);
  }
};

testAPI();
