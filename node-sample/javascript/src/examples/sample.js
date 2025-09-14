// sample.js
import { NaverClient } from '../client.js';
import 'dotenv/config'; // .env 파일에서 키 로딩 (npm i dotenv)

async function main() {
    // 환경 변수에서 키 불러오기 (.env에 값 저장해 두세요)
    const customerId = process.env.NAVER_CUSTOMER_ID;
    const apiKey = process.env.NAVER_API_KEY;
    const secretKey = process.env.NAVER_API_SECRET;

    if (!customerId || !apiKey || !secretKey) {
        console.error("❌ 환경변수(NAVER_CUSTOMER_ID, NAVER_API_KEY, NAVER_API_SECRET)가 없습니다.");
        process.exit(1);
    }

    const client = new NaverClient(customerId, apiKey, secretKey);

    try {
        // ✅ 광고 계정 조회 (GET 예시)
        const cmapParams = { "campaignType": "WEB_SITE" }
        const campaigns = await client.get('/ncc/campaigns', cmapParams);
        console.log('✅ campaigns:', campaigns);



    } catch (err) {
        if (err.response) {
            console.error("❌ status:", err.response.status);
            console.error("❌ data:", err.response.data);
        } else {
            console.error("❌ error:", err.message);
        }
    }
}

main();
