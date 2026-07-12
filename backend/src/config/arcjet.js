// src/config/arcjet.js
import arcjet, { tokenBucket, shield, detectBot } from "@arcjet/node"; // Fixed spelling & added arcjet
import { ENV } from "./env.js";

// Initialize Arcjet with security rules
export const aj = arcjet({
    key: ENV.ARCJET_KEY,
    characteristics: ["ip.src"], // Fixed typo from "i[.src" to "ip.src"
    rules: [
        // Shield protects your app from common attacks e.g., SQL injection, XSS
        shield({ mode: "LIVE" }),

        // Bot detection - block all bots except search engines
        detectBot({
            mode: "LIVE",
            allow: [
                "CATEGORY:SEARCH_ENGINE", // Allow legitimate search engine bots
            ],
        }),

        // Rate limiting with token bucket algorithm
        tokenBucket({
            mode: "LIVE",
            refillRate: 10,
            interval: 10,
            capacity: 15,
        }),
    ],
});