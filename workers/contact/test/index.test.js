import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../src/index.js';

const ORIGIN = 'https://www.codesolutions.be';
const valid = { name: 'Jane Doe', company: 'Voorbeeld BV', email: 'jane@example.com', phone: '', message: 'Hallo\nTweede regel', source: 'facebook / kmo' };

function setup({ allowed = true, fail = false } = {}) {
    const sent = [];
    return {
        sent,
        env: {
            ALLOWED_ORIGIN: ORIGIN,
            MAIL_FROM: 'website@example.com',
            MAIL_TO: 'info@example.com',
            RATE_LIMITER: { limit: async () => ({ success: allowed }) },
            EMAIL: {
                send: async (message) => {
                    if (fail) throw Object.assign(new Error('x'), { code: 'E_DELIVERY_FAILED' });
                    sent.push(message);
                }
            }
        }
    };
}

function call(env, body, { method = 'POST', origin = ORIGIN } = {}) {
    return worker.fetch(new Request('https://contact.example.com/', {
        method,
        headers: { Origin: origin, 'Content-Type': 'application/json' },
        body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined
    }), env);
}

test('sends a valid submission with the visitor as reply address', async () => {
    const { env, sent } = setup();
    const response = await call(env, valid);
    assert.equal(response.status, 200);
    assert.equal(sent.length, 1);
    assert.deepEqual(sent[0].replyTo, { email: 'jane@example.com', name: 'Jane Doe' });
    assert.equal(sent[0].to, 'info@example.com');
    assert.equal(sent[0].subject, 'Contactaanvraag van Voorbeeld BV');
    assert.match(sent[0].text, /Bron: facebook \/ kmo\n\nHallo\nTweede regel/);
    assert.doesNotMatch(sent[0].text, /Telefoon/);
});

test('strips line breaks from single-line fields', async () => {
    const { env, sent } = setup();
    await call(env, { ...valid, company: 'Voorbeeld\r\nBcc: x@example.com' });
    assert.doesNotMatch(sent[0].subject, /[\r\n]/);
});

test('reports invalid fields without sending', async () => {
    const { env, sent } = setup();
    const response = await call(env, { ...valid, name: ' ', email: 'geen-adres', message: 'x'.repeat(4001) });
    assert.equal(response.status, 422);
    assert.deepEqual((await response.json()).fields.sort(), ['email', 'message', 'name']);
    assert.equal(sent.length, 0);
});

test('accepts honeypot submissions without sending', async () => {
    const { env, sent } = setup();
    assert.equal((await call(env, { ...valid, website: 'spam' })).status, 200);
    assert.equal(sent.length, 0);
});

test('rejects foreign origins, methods, malformed bodies and excess traffic', async () => {
    const { env, sent } = setup();
    assert.equal((await call(env, valid, { origin: 'https://example.com' })).status, 403);
    assert.equal((await call(env, null, { method: 'GET' })).status, 405);
    assert.equal((await call(env, null, { method: 'OPTIONS' })).status, 204);
    assert.equal((await call(env, '{')).status, 400);
    assert.equal((await call(env, 'null')).status, 400);
    assert.equal((await call(env, 'x'.repeat(20001))).status, 413);
    assert.equal((await call(setup({ allowed: false }).env, valid)).status, 429);
    assert.equal(sent.length, 0);
});

test('reports a delivery failure', async () => {
    const { env } = setup({ fail: true });
    assert.equal((await call(env, valid)).status, 502);
});
