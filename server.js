const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const port = process.env.PORT || 10000;

app.use(bodyParser.json({ limit: '50kb' }));

app.post('/webhook', (req, res) => {
    res.status(200).send('Webhook Received and Acknowledged');

    console.log("==========================================");
    console.log("🎉 Notification Generix Reçue !");
    console.log("Payload complet :", req.body);

    const eventCode = req.body.eventCode;
    const entityId = req.body.entityId;

    console.log(`Code d'événement : ${eventCode}`);
    console.log(`ID de l'entité (Facture) : ${entityId}`);

    if (req.headers.authorization) {
        console.log(`Jeton d'Authentification (Bearer): ${req.headers.authorization.substring(0, 30)}...`);
    } else {
        console.log("ATTENTION : Jeton OAuth2 manquant !");
    }
    console.log("==========================================");
});

app.get('/', (req, res) => {
    res.send('Generix Webhook Receiver is running on Render!');
});

app.listen(port, () => {
    console.log(`Webhook server listening on port ${port}`);
});
