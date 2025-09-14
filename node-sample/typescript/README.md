# Naver SearchAD API – TypeScript Sample

## Getting started

### Pre-requirements

- **Node.js 18+** (권장 20+): [https://nodejs.org](https://nodejs.org)
- **Git**: [https://git-scm.com/downloads](https://git-scm.com/downloads)
- **npm** (또는 pnpm, yarn)

### Issue the API License and Secret key

1. NAVER 검색광고 센터 가입: [http://searchad.naver.com](http://searchad.naver.com)
2. 광고주/매니저 콘솔 접속: [http://manage.searchad.naver.com](http://manage.searchad.naver.com)
3. **Tools → API Manager**
4. **API License / Secret Key 발급**

   - 요청 시 필요한 헤더
     - `X-Timestamp`, `X-API-KEY`, `X-Customer`, `X-Signature`
   - 시그니처 규칙:
     ```
     {timestamp}.{HTTP_METHOD}.{PATH}
     // 예) 1726... .POST./api/ncc/campaigns
     // HMAC-SHA256(secret) → Base64
     ```

### Clone & Install

````bash
git clone https://github.com/naver/searchad-apidoc.git
cd searchad-apidoc/node-sample/typescript

# 의존성 설치
npm install


## Project Structure
node-sample/typescript/
    src/
        signature.ts        # HMAC-SHA256 시그니처 유틸
        client.ts           # Axios 기반 공통 클라이언트
        examples/
            sample.ts         # 실행 예시
    tsconfig.json
    package.json
    .env.example          # 환경변수 샘플


## Environment variables
- .env 파일을 프로젝트 루트에 생성하세요. (민감정보는 커밋 금지)
NAVER_CUSTOMER_ID=your_customer_id
NAVER_API_KEY=your_access_license
NAVER_API_SECRET=your_secret_key


## Configure TypeScript (ESM, NodeNext)
tsconfig.json (예시):
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["node"]
  },
  "include": ["src"]
}
````

## Scripts

package.json (예시):

```json
{
  "type": "module",
  "scripts": {
    "dev": "node --loader ts-node/esm src/examples/sample.ts",
    "build": "tsc",
    "start": "node dist/examples/sample.js"
  }
}
```

## Run sample

- 개발 실행 (ts-node)

```bash
npm run dev
```

- 빌드 후 실행

```bash
npm run build
npm run start
```
