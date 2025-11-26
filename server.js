const express = require('express');
const bodyParser = require('body-parser');
const app = express();

// Render utilisera la variable d'environnement PORT
const port = process.env.PORT || 10000; // Changer le port par défaut pour être plus sûr

// Middleware pour analyser le corps des requêtes JSON (limite 50kb pour sécurité)
app.use(bodyParser.json({ limit: '50kb' }));

// ----------------------------------------------------------------
// Endpoint de Réception du Webhook Generix
// Le chemin sera https://votre-app-render.onrender.com/webhook
// ----------------------------------------------------------------
app.post('/webhook', (req, res) => {
    
    // RÈGLE CRUCIALE : Répondre 200 OK immédiatement
    res.status(200).send('Webhook Received and Acknowledged'); 

    // --- LOGIQUE DE TRAITEMENT ---
    const eventCode = req.body.eventCode;
    const entityId = req.body.entityId;

    console.log("==========================================");
    console.log("🎉 Notification Generix Reçue !");
    console.log(`Code d'événement : ${eventCode}`);
    console.log(`ID de l'entité (Facture) : ${entityId}`);
    
    // Si l'authentification OAuth2 fonctionne, cet en-tête sera présent
    if (req.headers.authorization) {
        console.log(`Jeton d'Authentification (Bearer): ${req.headers.authorization.substring(0, 30)}...`); 
    } else {
        console.log("ATTENTION : Jeton OAuth2 manquant ! Schéma de sécurité non fonctionnel ?");
    }
    console.log("==========================================");
    
    // NOTE : Le traitement (GET /v1/invoices/{entityId}) se ferait ici de manière asynchrone.
});

app.get('/', (req, res) => {
    res.send('Generix Webhook Receiver is running on Render!');
});

app.listen(port, () => {
    console.log(`Webhook server listening on port ${port}`);
});