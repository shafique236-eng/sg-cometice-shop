import { auth } from "./firebase.js";
import dotenv from 'dotenv';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(express.json());
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
app.use(express.static(path.join(__dirname, 'public')));

const products = [
  { id: 1, name: 'Clear-Skin Anti-Acne Face Serum', size: '30 ml', image: 'serum.jpg', tagline: 'Target. Soothe. Clarify.',
    benefits: ['Controls breakouts and excess oil', 'Unclogs pores with 2% Salicylic Acid', 'Fades acne marks with Niacinamide and Tea Tree', 'Calms redness and strengthens skin barrier'] },
  { id: 2, name: 'Clear-Skin Anti-Acne Soap', size: '100 g', image: 'soap.jpg', tagline: 'Purify. Control. Soothe.',
    benefits: ['Fights acne-causing bacteria', 'Unclogs pores and gently exfoliates', 'Controls excess oil', 'Calms redness and blemishes'] },
  { id: 3, name: 'Royal Bridal Glow Face Wash', size: '150 ml', image: 'facewash.jpg', tagline: 'Purify. Brighten. Illuminate.',
    benefits: ['Instantly brightens for bridal radiance', 'Gently cleanses without drying', 'Fades dark spots and evens skin tone', 'Rich in antioxidants for a golden glow'] },
  { id: 4, name: 'Rose-Glow 3D Antioxidant Capsule Cream', size: '50 g', image: 'cream.jpg', tagline: 'Pop. Melt. Glow.',
    benefits: ['Brightens and evens skin tone', '24-hour deep barrier hydration', 'Antioxidant pollution shield', 'Micro-encapsulated peptides and Vitamin E'] }
];
app.get('/api/products', (req, res) => res.json(products));
app.post('/api/create-order', async (req, res) => {
  const order = await razorpay.orders.create({
    amount: req.body.amount * 100,
    currency: 'INR',
  });
  res.json(order);
});

app.post('/api/verify-payment', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');
  res.json({ success: expected === razorpay_signature });
});
app.post('/api/signup', async (req, res) => {
  const { email, password } = req.body;
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    res.status(201).json({ message: 'User created' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    res.status(200).json({ message: 'Login successful' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
app.listen(3000, () => console.log('वेबसाइट चालू है: http://localhost:3000'));