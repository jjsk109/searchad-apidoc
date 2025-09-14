// signature.ts
import crypto from 'crypto';
export function makeSignature(secret: string, message: string) {
    return crypto.createHmac('sha256', secret).update(message).digest('base64');
}