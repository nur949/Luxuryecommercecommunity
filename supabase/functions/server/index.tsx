import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import * as kv from './kv_store.tsx';

const app = new Hono();
app.use('*', logger(console.log));
app.use('*', cors({ origin: '*' }));

const routeBase = '/make-server-1e276f3d';

// Mock Product Data
const PRODUCTS = [
  {
    id: "prod_01",
    name: "Obsidian Chronograph",
    category: "Watches",
    price: 12500,
    description: "A masterclass in horological engineering. Features a brushed titanium case, sapphire crystal, and an in-house automatic movement with a 72-hour power reserve.",
    imageUrl: "https://images.unsplash.com/photo-1634113709155-5c2756711384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGJsYWNrJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzYwNzEzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    details: ["41mm case diameter", "Water-resistant to 100m", "Titanium deployment clasp", "Swiss Made"]
  },
  {
    id: "prod_02",
    name: "Verona Leather Tote",
    category: "Bags",
    price: 3400,
    description: "Handcrafted in Italy from full-grain calfskin leather. The Verona Tote combines timeless elegance with everyday practicality, featuring gold-plated hardware and a suede-lined interior.",
    imageUrl: "https://images.unsplash.com/photo-1774702535799-4d08aec80b96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGxlYXRoZXIlMjBoYW5kYmFnJTIwbHV4dXJ5fGVufDF8fHx8MTc3NjA3MTMyMnww&ixlib=rb-4.1.0&q=80&w=1080",
    details: ["100% Calfskin leather", "Gold-plated brass hardware", "Interior zip pocket", "Made in Italy"]
  },
  {
    id: "prod_03",
    name: "Eternity Diamond Ring",
    category: "Jewelry",
    price: 18500,
    description: "A symbol of eternal grace. This exquisite ring features a flawless 2-carat cushion-cut diamond set in 18k white gold, flanked by pavé-set diamonds along the band.",
    imageUrl: "https://images.unsplash.com/photo-1605102062083-ae61a51393f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwamV3ZWxyeSUyMGRpYW1vbmQlMjByaW5nfGVufDF8fHx8MTc3NjA3MTMyMnww&ixlib=rb-4.1.0&q=80&w=1080",
    details: ["2.00 Carat Center Stone", "VVS1 Clarity, D Color", "18k White Gold", "GIA Certified"]
  },
  {
    id: "prod_04",
    name: "Noir Essentiel Eau de Parfum",
    category: "Fragrance",
    price: 380,
    description: "An intoxicating blend of rare oud, damask rose, and rich vanilla. Noir Essentiel is a bold, enigmatic fragrance that lingers from dusk till dawn.",
    imageUrl: "https://images.unsplash.com/photo-1772191399367-91ed8d95664b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbHV4dXJ5JTIwcGVyZnVtZSUyMGJvdHRsZXxlbnwxfHx8fDE3NzYwNzEzMjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    details: ["100ml / 3.4 oz", "Top notes: Bergamot, Pink Pepper", "Base notes: Oud, Vanilla, Amber", "Made in France"]
  },
  {
    id: "prod_05",
    name: "Milanese Silk Scarf",
    category: "Accessories",
    price: 450,
    description: "Woven from 100% pure Mulberry silk, this scarf features a bespoke geometric motif inspired by modernist architecture. Perfect for adding a touch of sophistication to any ensemble.",
    imageUrl: "https://images.unsplash.com/photo-1769509456084-dacd3cde0e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2NhcmYlMjBsdXh1cnklMjBmYXNoaW9ufGVufDF8fHx8MTc3NjA3MTMyMnww&ixlib=rb-4.1.0&q=80&w=1080",
    details: ["90 x 90 cm", "100% Mulberry Silk", "Hand-rolled edges", "Dry clean only"]
  },
  {
    id: "prod_06",
    name: "Signature Cardholder",
    category: "Accessories",
    price: 290,
    description: "Minimalist luxury in the palm of your hand. Crafted from textured Saffiano leather with four card slots and a central compartment for notes.",
    imageUrl: "https://images.unsplash.com/photo-1772651983030-565c2b7be181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwd2FsbGV0JTIwbHV4dXJ5JTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzc2MDcxMzIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    details: ["Saffiano Leather", "4 Card Slots", "Embossed Logo", "10cm x 7cm"]
  }
];

// GET All Products
app.get(`${routeBase}/products`, (c) => {
  return c.json(PRODUCTS);
});

// GET Single Product
app.get(`${routeBase}/products/:id`, (c) => {
  const id = c.req.param('id');
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return c.json({ error: 'Product not found' }, 404);
  return c.json(product);
});

// GET Cart
app.get(`${routeBase}/cart/:sessionId`, async (c) => {
  const sessionId = c.req.param('sessionId');
  try {
    const cart = await kv.get(`cart_${sessionId}`);
    return c.json(cart || { items: [] });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// POST Add to Cart
app.post(`${routeBase}/cart/:sessionId`, async (c) => {
  const sessionId = c.req.param('sessionId');
  const body = await c.req.json();
  const { productId, quantity } = body;
  
  try {
    let cart = await kv.get(`cart_${sessionId}`);
    if (!cart) cart = { items: [] };
    
    const existingItem = cart.items.find((i: any) => i.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }
    
    await kv.set(`cart_${sessionId}`, cart);
    return c.json(cart);
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// DELETE Cart Item
app.delete(`${routeBase}/cart/:sessionId/:productId`, async (c) => {
  const sessionId = c.req.param('sessionId');
  const productId = c.req.param('productId');
  
  try {
    let cart = await kv.get(`cart_${sessionId}`);
    if (!cart) return c.json({ items: [] });
    
    cart.items = cart.items.filter((i: any) => i.productId !== productId);
    await kv.set(`cart_${sessionId}`, cart);
    
    return c.json(cart);
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

// POST Checkout
app.post(`${routeBase}/checkout/:sessionId`, async (c) => {
  const sessionId = c.req.param('sessionId');
  const body = await c.req.json();
  
  try {
    const cart = await kv.get(`cart_${sessionId}`);
    if (!cart || cart.items.length === 0) {
      return c.json({ error: 'Cart is empty' }, 400);
    }
    
    const orderId = `ord_${Date.now()}`;
    const order = {
      id: orderId,
      items: cart.items,
      details: body,
      status: 'processing',
      createdAt: new Date().toISOString()
    };
    
    // Save order
    await kv.set(`order_${orderId}`, order);
    // Clear cart
    await kv.del(`cart_${sessionId}`);
    
    return c.json({ success: true, orderId });
  } catch (error: any) {
    return c.json({ error: error.message }, 500);
  }
});

Deno.serve(app.fetch);
