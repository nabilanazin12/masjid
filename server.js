// server.js
const express = require('express');
const app = express();
const stripe = require('stripe')('process.env.STRIPE_SECRET_KEY'); // Replace with your key
app.use(express.json());
app.use(express.static('public')); // serve frontend files

app.post('/create-checkout-session', async (req, res) => {
  const { amount, recurring } = req.body;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: recurring ? 'subscription' : 'payment',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: { name: 'Masjid Donation' },
          unit_amount: amount,
          recurring: recurring ? { interval: 'month' } : undefined,
        },
        quantity: 1,
      },
    ],
    success_url: 'https://islamiccenterofatlanticcity.org/wp-admin/admin.php?page=wpmudev-settings&success=1763262375&success-action=autoupdate-dashboard#apikey',
    cancel_url: 'https://islamiccenterofatlanticcity.org/wp-admin/admin.php?page=wpmudev-settings&success=1763262375&success-action=autoupdate-dashboard#apikeyhttps://yourwebsite.com/cancel',
  });

  res.json({ url: session.url });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));