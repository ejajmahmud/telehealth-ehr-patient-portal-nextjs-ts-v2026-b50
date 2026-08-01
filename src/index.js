const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'telehealth-ehr-patient-portal-nextjs-ts-v2026-b50',
        category: 'Tele-Healthcare EHR & Patient Portal',
        tech: 'TypeScript / Next.js 14 App Router',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[telehealth-ehr-patient-portal-nextjs-ts-v2026-b50] Server running on port ${PORT}`);
});
