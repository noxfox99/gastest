export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Timestamp');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { url, method = 'GET', authorization, timestamp } = req.body || {};

    if (!url || !authorization || !timestamp) {
        return res.status(400).json({ error: 'Missing url, authorization, or timestamp' });
    }

    try {
        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authorization,
                'Timestamp': timestamp,
            },
        });

        const text = await response.text();
        let data;
        try { data = JSON.parse(text); } catch { data = text; }

        return res.status(200).json({
            status: response.status,
            ok: response.ok,
            data,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
}
