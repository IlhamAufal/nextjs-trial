import crypto from "crypto";

// membuat konstanta yang akan menjadi nama cookie session
const SESSION_COOKIE = 'ilham_session'

// function yang mengubah token jadi hash SHA-256
function sha256(input: string): string{
    return crypto.createHash('sha256').update(input).digest('hex')
}

// penghasil token acak
function generateToken():string {
    return crypto.randomBytes(32).toString('base64url')
}

export {SESSION_COOKIE, sha256, generateToken};