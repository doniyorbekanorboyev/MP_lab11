// functions/index.js - FINAL FIX: V2 Modular Syntax

// Import specific functions for better compatibility
const { onRequest } = require("firebase-functions/v2/https");
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { logger } = require("firebase-functions"); // Logger is often imported separately in v2

const admin = require("firebase-admin");

admin.initializeApp();

// --- Task 7: HTTP-triggered Function (10 points) ---
// Using V2 syntax: onRequest
exports.helloHttp = onRequest(async (request, response) => {
  logger.info("HTTP V2 function triggered.");
  response.send({
    "status": "success",
    "message": "Hello from an HTTP-triggered Cloud Function!",
    "timestamp": new Date().toISOString(), 
  });
});

// --- Task 8: Firestore-triggered Function (10 points) ---
// Using V2 syntax: onDocumentCreated
exports.onNewMessage = onDocumentCreated("messages/{docId}", (event) => {
    // Event data for a creation trigger
    const snapshot = event.data; 
    
    if (!snapshot) {
      logger.error("No data found in snapshot.");
      return;
    }
    
    // Get the data of the new message
    const data = snapshot.data();
    
    // Log the content
    logger.log("New message (ID:", event.params.docId, "):", data.text); 
    
    return null;
});