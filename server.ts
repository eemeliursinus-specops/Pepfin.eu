import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/create-checkout-session", async (req, res) => {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    
    if (!stripeKey) {
      console.error("STRIPE_SECRET_KEY is missing");
      return res.status(500).json({ 
        error: "Stripe-avainta ei ole asetettu. Lisää STRIPE_SECRET_KEY asetuksiin." 
      });
    }

    const stripe = new Stripe(stripeKey);
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Ostoskori on tyhjä." });
    }

    // Define product prices (in a real app, fetch these from a database)
    const products = {
      'melanotan-2': { name: 'Melanotan 2 (10mg)', price: 5000 }, // price in cents
      'retatrutide': { name: 'Retatrutide (10mg)', price: 11000 },
      'ghk-cu': { name: 'GHK-Cu (100mg)', price: 6000 },
    };

    try {
      const line_items = items.map((item: { id: string; quantity: number }) => {
        const product = products[item.id as keyof typeof products];
        if (!product) throw new Error(`Tuotetta ${item.id} ei löytynyt.`);
        
        return {
          price_data: {
            currency: 'eur',
            product_data: {
              name: product.name,
            },
            unit_amount: product.price,
          },
          quantity: item.quantity,
        };
      });

      const baseUrl = process.env.APP_URL || `http://localhost:${PORT}`;
      
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items,
        mode: 'payment',
        success_url: `${baseUrl}/?success=true`,
        cancel_url: `${baseUrl}/?canceled=true`,
      });

      res.json({ id: session.id, url: session.url });
    } catch (error: any) {
      console.error("Stripe error:", error);
      res.status(500).json({ error: "Maksutapahtuman luominen epäonnistui: " + error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
