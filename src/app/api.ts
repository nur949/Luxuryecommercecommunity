import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-1e276f3d`;
const HEADERS = {
  'Authorization': `Bearer ${publicAnonKey}`,
  'Content-Type': 'application/json'
};

// Generate a random session ID for an unauthenticated user cart
export const getSessionId = () => {
  let sessionId = localStorage.getItem('guest_session_id');
  if (!sessionId) {
    sessionId = 'sess_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('guest_session_id', sessionId);
  }
  return sessionId;
};

export const fetchProducts = async () => {
  const res = await fetch(`${API_BASE}/products`, { headers: HEADERS });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
};

export const fetchProductById = async (id: string) => {
  const res = await fetch(`${API_BASE}/products/${id}`, { headers: HEADERS });
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
};

export const getCart = async () => {
  const sid = getSessionId();
  const res = await fetch(`${API_BASE}/cart/${sid}`, { headers: HEADERS });
  if (!res.ok) throw new Error('Failed to fetch cart');
  return res.json();
};

export const addToCart = async (productId: string, quantity: number = 1) => {
  const sid = getSessionId();
  const res = await fetch(`${API_BASE}/cart/${sid}`, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({ productId, quantity })
  });
  if (!res.ok) throw new Error('Failed to add to cart');
  return res.json();
};

export const removeFromCart = async (productId: string) => {
  const sid = getSessionId();
  const res = await fetch(`${API_BASE}/cart/${sid}/${productId}`, {
    method: 'DELETE',
    headers: HEADERS
  });
  if (!res.ok) throw new Error('Failed to remove from cart');
  return res.json();
};

export const checkout = async (details: any) => {
  const sid = getSessionId();
  const res = await fetch(`${API_BASE}/checkout/${sid}`, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify(details)
  });
  if (!res.ok) throw new Error('Failed to checkout');
  return res.json();
};