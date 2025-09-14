// client.ts
import axios, { AxiosInstance } from 'axios';
import { makeSignature } from './signature.js';

export class NaverClient {
    private http: AxiosInstance;

    constructor(
        private customerId: string,
        private apiKey: string,
        private secret: string,
        baseURL = 'https://api.searchad.naver.com' // /ncc/... 사용
    ) {
        this.http = axios.create({ baseURL, timeout: 15000 });
    }

    private buildQuery(params?: Record<string, string | number | boolean>) {
        if (!params) return '';
        const usp = new URLSearchParams();
        Object.entries(params).forEach(([k, v]) => usp.append(k, String(v)));
        const qs = usp.toString();
        return qs ? `?${qs}` : '';
    }

    private headers(method: string, path: string) {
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

    async get(path: string, params?: Record<string, any>) {
        const qs = this.buildQuery(params);
        return this.http.get(`${path}${qs}`, { headers: this.headers('GET', path) }).then(r => r.data);
    }

    async post(path: string, body?: unknown) {
        return this.http.post(path, body, { headers: this.headers('POST', path) }).then(r => r.data);
    }

    async put(path: string, body?: unknown, params?: Record<string, string | number | boolean>) {
        const qs = this.buildQuery(params);
        return this.http.put(`${path}${qs}`, body, { headers: this.headers('PUT', path) }).then(r => r.data);
    }

    async delete(path: string, params?: Record<string, any>) {
        const qs = this.buildQuery(params);
        return this.http.delete(`${path}${qs}`, { headers: this.headers('DELETE', path) }).then(r => r.status);
    }
}
