import axios from 'axios';
import { makeSignature } from './signature.js';

export class NaverClient {
    constructor(
        customerId,
        apiKey,
        secret,
        baseURL = 'https://api.searchad.naver.com' // 기본 API 엔드포인트
    ) {
        this.customerId = customerId;
        this.apiKey = apiKey;
        this.secret = secret;
        this.http = axios.create({ baseURL, timeout: 15000 });
    }

    buildQuery(params) {
        if (!params) return '';
        const usp = new URLSearchParams();
        Object.entries(params).forEach(([k, v]) => usp.append(k, String(v)));
        const qs = usp.toString();
        return qs ? `?${qs}` : '';
    }

    headers(method, path) {
        const ts = Date.now().toString();
        const msg = `${ts}.${method}.${path}`;
        const sig = makeSignature(this.secret, msg);

        return {
            'Content-Type': 'application/json; charset=UTF-8',
            'X-Timestamp': ts,
            'X-API-KEY': this.apiKey,
            'X-Customer': String(this.customerId),
            'X-Signature': sig,
        };
    }

    async get(path, params) {
        const qs = this.buildQuery(params);
        const res = await this.http.get(`${path}${qs}`, { headers: this.headers('GET', path) });
        return res.data;
    }

    async post(path, body) {
        const res = await this.http.post(path, body, { headers: this.headers('POST', path) });
        return res.data;
    }

    async put(path, body, params) {
        const qs = this.buildQuery(params);
        const res = await this.http.put(`${path}${qs}`, body, { headers: this.headers('PUT', path) });
        return res.data;
    }

    async delete(path, params) {
        const qs = this.buildQuery(params);
        const res = await this.http.delete(`${path}${qs}`, { headers: this.headers('DELETE', path) });
        return res.status;
    }
}
