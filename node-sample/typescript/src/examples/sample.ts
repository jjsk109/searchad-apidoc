import 'dotenv/config';
import { NaverClient } from '../client.js';

function toUtcZ(dateKst: string) {
    // dateKst 예: "2025-09-15T00:00:00+09:00"
    return new Date(dateKst).toISOString(); // 자동으로 yyyy-MM-ddTHH:mm:ss.SSSZ 형태
}

async function main() {
    const customerId = process.env.NAVER_CUSTOMER_ID!;
    const apiKey = process.env.NAVER_API_KEY!;
    const secretKey = process.env.NAVER_API_SECRET!;


    const client = new NaverClient(customerId, apiKey, secretKey);

    /**
     * ## 비즈머니 
     * ### Bizmoney: get : /billing/bizmoney
     * 
     */

    const bizmoney = await client.get('/billing/bizmoney');
    console.log('✅ bizmoney:', bizmoney);

    /**
     * ## 캠페인 
     * ### List (by campaign type ) : /ncc/campaigns
     * 
     */
    const cmapParams = { "campaignType": "WEB_SITE" }
    const campaigns = await client.get('/ncc/campaigns', cmapParams);
    console.log('✅ campaigns:', campaigns);

    // ### create campaign
    const periodStart = toUtcZ("2025-09-15T00:00:00+09:00"); // → "2025-09-14T15:00:00.000Z"
    const periodEnd = toUtcZ("2025-12-31T23:59:59+09:00"); // → "2025-12-31T14:59:59.000Z"

    const campBody = {
        campaignTp: "WEB_SITE",          // 캠페인 유형
        name: "WebsiteTest2",// 캠페인 이름
        customerId: "2657655",
        usePeriod: true,
        periodStartDt: periodStart,
        periodEndDt: periodEnd,
        userLock: false                  // 캠페인 활성화
    };
    const newCampaigns = await client.post('/ncc/campaigns', campBody);
    console.log('✅ new campaigns:', newCampaigns);

    // ### put campaign
    // - /ncc/campaigns/{campaignId}{?fields}
    const campUpdateBody = {
        fields: {
            userLock: "",
            budget: 100,
        }
    }
    const updateCampaigns = await client.put('/ncc/campaigns/{}', campUpdateBody);
    console.log('✅ update campaigns:', updateCampaigns);

    /**
     * ## 광고 그룹 
     * ### List (by campaign id) : /ncc/adgroups
     * 
     */
    const adGroupParams = { "nccCampaignId": "" }
    const adGroup = await client.get('/ncc/adgroups', adGroupParams);
    console.log('✅ ad group:', adGroup);

    /**
     * ## 광고 키워드
     * ### List(by adgroup id) : /ncc/keywords
     */
    const adKeywordParams = { "nccAdgroupId": "" }
    const adKeyword = await client.get('/ncc/keywords', adKeywordParams);
    console.log('✅ ad keyword:', adKeyword);

    /**
     * ## 광고 소재
     * ### List(by adgroup id) : /ncc/ads
     */
    const adsParams = { "nccAdgroupId": "" }
    const ads = await client.get('/ncc/ads', adsParams);
    console.log('✅ ad keyword:', ads);



}

main().catch((e) => {
    console.error('❌ Error:', e);
    process.exit(1);
});