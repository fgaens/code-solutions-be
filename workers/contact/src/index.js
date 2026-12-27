const MAX_BODY_BYTES = 20000;
const LIMITS = { name: 100, company: 150, email: 254, phone: 40, message: 4000, source: 200 };
const REQUIRED = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

function respond(status, body, env) {
    return new Response(body === null ? null : JSON.stringify(body), {
        status,
        headers: {
            'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
            'Access-Control-Allow-Methods': 'POST',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Cache-Control': 'no-store',
            'Content-Type': 'application/json',
            Vary: 'Origin'
        }
    });
}

function clean(value, multiline) {
    if (typeof value !== 'string') return '';
    const pattern = multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]+/g;
    return value.replace(/\r\n?/g, '\n').replace(pattern, ' ').trim();
}

export function parseSubmission(input) {
    const values = {};
    const invalid = [];
    for (const [field, limit] of Object.entries(LIMITS)) {
        values[field] = clean(input[field], field === 'message');
        if (values[field].length > limit) invalid.push(field);
    }
    for (const field of REQUIRED) {
        if (!values[field]) invalid.push(field);
    }
    if (values.email && !EMAIL_PATTERN.test(values.email)) invalid.push('email');
    return { values, invalid: [...new Set(invalid)] };
}

export function buildMessage(values, env) {
    const details = [
        ['Naam', values.name],
        ['Bedrijf', values.company],
        ['E-mail', values.email],
        ['Telefoon', values.phone],
        ['Bron', values.source]
    ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
    return {
        from: { email: env.MAIL_FROM, name: 'Website Code Solutions' },
        to: env.MAIL_TO,
        replyTo: { email: values.email, name: values.name },
        subject: `Contactaanvraag van ${values.company || values.name}`,
        text: `${details.join('\n')}\n\n${values.message}\n`
    };
}

export default {
    async fetch(request, env) {
        if (request.headers.get('Origin') !== env.ALLOWED_ORIGIN) return respond(403, { error: 'origin' }, env);
        if (request.method === 'OPTIONS') return respond(204, null, env);
        if (request.method !== 'POST') return respond(405, { error: 'method' }, env);

        const { success } = await env.RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
        if (!success) return respond(429, { error: 'rate' }, env);

        const body = await request.text();
        if (body.length > MAX_BODY_BYTES) return respond(413, { error: 'size' }, env);

        let input;
        try {
            input = JSON.parse(body);
        } catch {
            return respond(400, { error: 'json' }, env);
        }
        if (!input || typeof input !== 'object') return respond(400, { error: 'json' }, env);
        if (input.website) return respond(200, { ok: true }, env);

        const { values, invalid } = parseSubmission(input);
        if (invalid.length) return respond(422, { error: 'validation', fields: invalid }, env);

        try {
            await env.EMAIL.send(buildMessage(values, env));
        } catch (error) {
            console.error('send failed', error.code || error.name);
            return respond(502, { error: 'send' }, env);
        }
        return respond(200, { ok: true }, env);
    }
};
