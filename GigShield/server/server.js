const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

const path = require('path');
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../client')));


// In-memory data
let users = [];
let policies = [];
let claims = [];

// Risk multipliers
const RISK_MULTIPLIERS = {
  'low': 1.0,
  'medium': 1.25,
  'high': 1.5
};

const HOURLY_RATES = { 'zomato': 25, 'swiggy': 28 };

// User Registration
app.post('/api/register', (req, res) => {
  const { name, phone, platform, zone } = req.body;
  
  if (!name || !phone || !platform || !zone) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const userId = Date.now().toString();
  const user = { id: userId, name, phone, platform, zone, createdAt: new Date().toISOString() };
  users.push(user);

  // Auto create policy
  const basePremium = 40;
  const riskMultiplier = RISK_MULTIPLIERS[zone] || 1.0;
  const weeklyPremium = Math.round(basePremium * riskMultiplier);
  const maxPayout = 5000;

  const policyId = `policy_${userId}`;
  const policy = {
    id: policyId,
    userId,
    weeklyPremium,
    maxPayout,
    status: 'ACTIVE',
    coverage: Math.round(weeklyPremium * 10) // Simple logic
  };
  policies.push(policy);

  res.json({ user, policy });
});

// Get Dashboard Data
app.get('/api/dashboard/:phone', (req, res) => {
  const { phone } = req.params;
  const user = users.find(u => u.phone === phone);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const userPolicies = policies.filter(p => p.userId === user.id);
  const userClaims = claims.filter(c => c.userId === user.id);

  res.json({ user, policies: userPolicies, claims: userClaims });
});

// Simulate Triggers
app.post('/api/trigger/:phone/:type', (req, res) => {
  const { phone, type } = req.params;
  const user = users.find(u => u.phone === phone);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const policy = policies.find(p => p.userId === user.id && p.status === 'ACTIVE');
  if (!policy) return res.status(404).json({ error: 'No active policy' });

  // Simulate hours lost based on trigger
  const hoursLost = type === 'outage' ? 4 : 2;
  const hourlyRate = HOURLY_RATES[user.platform.toLowerCase()] || 25;
  const payout = Math.round(hoursLost * hourlyRate * 1.2); // 20% factor
  const maxPayoutPerClaim = 500;

  const claimId = `claim_${Date.now()}`;
  const claim = {
    id: claimId,
    userId: user.id,
    policyId: policy.id,
    trigger: type,
    hoursLost,
    payout: Math.min(payout, maxPayoutPerClaim),
    status: 'APPROVED',
    paidAt: new Date().toISOString()
  };

  claims.push(claim);

  res.json({ success: true, claim, message: `₹${claim.payout} credited via UPI` });
});

app.get('/', (req, res) => {
  res.json({ status: 'GigShield API running', endpoints: ['/api/register', '/api/dashboard/:phone', '/api/trigger/:phone/:type'] });
});

app.get('/health', (req, res) => res.json({ status: 'OK' }));

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.listen(PORT, () => {
  console.log(`GigShield Server running on http://localhost:${PORT}`);
  console.log('Test: http://localhost:3001/health');
});

