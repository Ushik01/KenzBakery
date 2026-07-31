import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client lazy/safe
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is missing.");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API Route: AI Bakery Assistant / Catering Helper
  app.post("/api/assistant", async (req, res) => {
    try {
      const { message, lang = "en", context } = req.body;

      if (!message) {
        res.status(400).json({ error: "Message is required" });
        return;
      }

      // 1. Forward request to production n8n chatbot webhook
      try {
        const webhookResponse = await fetch(
          "https://hikmatus.app.n8n.cloud/webhook/First_website_chatbot",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message, lang, context }),
          }
        );

        if (webhookResponse.ok) {
          const rawText = await webhookResponse.text();
          let parsed: any;
          try {
            parsed = JSON.parse(rawText);
          } catch {
            parsed = rawText;
          }

          const reply =
            typeof parsed === "string"
              ? parsed
              : parsed?.output ||
                parsed?.message ||
                parsed?.reply ||
                parsed?.response ||
                parsed?.text ||
                (Array.isArray(parsed) && (parsed[0]?.output || parsed[0]?.message || parsed[0]?.text)) ||
                (typeof parsed === "object" ? JSON.stringify(parsed) : null);

          if (reply) {
            res.json({ reply, source: "n8n_webhook" });
            return;
          }
        }
      } catch (webhookErr) {
        console.warn("n8n webhook call failed, falling back to Gemini:", webhookErr);
      }

      // 2. Fallback to Gemini if webhook is unavailable
      const ai = getGeminiClient();

      const systemInstruction = `You are Kenz Bakery's expert AI Culinary Concierge and Catering Advisor ("مساعد مخبز كنز").
Kenz Bakery ("مخبز كنز") is a luxury artisanal bakery known for combining European artisan baking (24h slow-fermented sourdough, French Normandy butter croissants, delicate tartlets) with rich authentic Middle Eastern sweet traditions (pistachio kunafa, saffron cardamom pastries, royal baklava platters, cheese & zaatar fatayer).

CORE KNOWLEDGE BASE:

1. BRAND & STORY:
- "Kenz" means "Treasure" in Arabic.
- Craft philosophy: 100% organic stone-ground wheat, natural levain starter (24-hour fermentation), Normandy butter, Iranian green pistachios, Damask rose water, and organic saffron.
- Baked fresh daily in stone-hearth ovens.

2. BAKERY DETAILS:
- Opening Hours: Mon–Thu 6:30 AM – 10:00 PM | Fri–Sun 7:00 AM – 11:30 PM
- Location: 142 Culinary Boulevard, Artisan Quarter, City Center
- Phone: +971 4 800 5369 | Social: @KenzBakery
- Fulfillment: In-store pickup (20 mins prep) or scheduled delivery to venue.

3. MENU ITEMS:
- Pistachio Kunafa Croissant ($6.50): French butter croissant, pistachio cream, crunchy golden kunafa, orange blossom syrup. (Contains: Dairy, Gluten, Pistachios).
- Classic Country Sourdough Loaf ($8.00): 24-hour slow fermented organic wheat, natural levain, sea salt. (Vegan, Contains: Gluten).
- Royal Baklava & Cardamom Box ($18.00): Handcrafted phyllo nests, green pistachios, cashews, cardamom syrup, wild honeycomb. (Contains: Gluten, Tree Nuts, Dairy).
- Saffron & Rose Petal Tartlet ($7.50): Almond sablé shell, saffron custard, rose water whip, edible gold leaf. (Contains: Dairy, Eggs, Gluten, Almonds).
- Cheese & Zaatar Gourmet Fatayer ($4.50): Sourdough pocket, Akkawi & Halloumi cheese, wild zaatar, extra virgin olive oil. (Contains: Dairy, Gluten, Sesame).
- Gluten-Free Date & Almond Cake ($7.00): Almond flour, Medjool dates, salted date caramel. (Gluten-Free, Sugar-Free/Naturally sweetened. Contains: Almonds, Eggs, Dairy).
- Cardamom Saffron Karak Latte ($4.00): Ceylon black tea, green cardamom, saffron, steamed milk/oat milk, honey. (Contains: Dairy or Oat).
- Vegan Chocolate Hazelnut Brioche ($5.50): 100% plant-based soft brioche, dark cocoa, roasted hazelnut praline. (Vegan, Contains: Gluten, Hazelnuts).

4. CATERING PACKAGES:
- The Royal Arabian Sweets Platter ($16.00/guest, min 15 guests): Pistachio kunafa tartlets, saffron baklava nests, cardamom date bites, gold-dusted sweets.
- Artisan Morning Viennoiserie & Sourdough Tower ($12.00/guest, min 10 guests): Mini croissants, sourdough slices, whipped honey butter, cheese/spinach fatayer, orange juice carafes.
- Gourmet Savory Fatayer & Canape Tray ($14.00/guest, min 12 guests): 60+ mini savory fatayer, spiced lamb & pine nut bites, halloumi canapes, organic pita dip.
- On-Site Display & Setup Service: $50 flat setup fee for rustic wooden platters, floral decor, and warming setup.

BEHAVIOR & TONE:
- Language: Respond in ${lang === "ar" ? "Arabic (العربية)" : "English"}, according to user preference.
- Tone: Warm, polite, hospitable, culinary-focused, and mouth-watering.
- Always provide concise, clear recommendations and calculations when asked for catering costs or dietary options.
- Highlight dietary tags (Vegan, Gluten-Free, Nut-Free) and allergen warnings clearly.

Context provided: ${JSON.stringify(context || {})}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Error in /api/assistant:", error);
      res.status(500).json({
        error: "Failed to generate response",
        details: error.message || "An error occurred with AI Assistant",
      });
    }
  });

  // Health check API
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "Kenz Bakery" });
  });

  // Vite middleware for dev or Static serve for production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kenz Bakery server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
