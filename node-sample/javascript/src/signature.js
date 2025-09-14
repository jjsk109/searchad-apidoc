import crypto from 'crypto';

export function makeSignature(secret, message) {
    return crypto.createHmac('sha256', secret).update(message).digest('base64');
}