// backend/server.js
require('dotenv').config();
const express = require('express');
const crypto = require('crypto-js');
const cors = require('cors');
const fetch = require('node-fetch'); // Assuming you're using Node.js, you may need to install this

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

 
const API_KEY = process.env.YAYA_API_KEY;
const API_SECRET = process.env.YAYA_API_SECRET;
const YAYA_BASE_URL = process.env.YAYA_API_BASE_URL;
const YAYA_CURRENT_USER = process.env.YAYA_CURRENT_USER;

// Function to sign the request using HMAC-SHA256
const signMessage = (timestamp, method, endpoint, body) => {
  const preHashString = `${timestamp}${method}${endpoint}${body}`;
  const hmac = crypto.HmacSHA256(preHashString, API_SECRET);
  return crypto.enc.Base64.stringify(hmac);
};

 
app.get('/api/transactions/find-by-user', async (req, res) => {
  try {
    // Use YAYA_CURRENT_USER as default if no account_name is provided
    const { account_name } = req.query;
    const finalAccountName = account_name || YAYA_CURRENT_USER;

    if (!finalAccountName) {
      return res.status(400).json({ error: 'Account name is required and YAYA_CURRENT_USER is not configured' });
    }

    const timestamp =30000;
    // Correct endpoint for signing: no query parameters     const signingEndpoint = `/api/en/transaction/find-by-user`;
    const method = 'GET';
    const body = ''; // GET requests have an empty body

    const signature = signMessage(timestamp, method, signingEndpoint, body);

    const headers = {
      'YAYA-API-KEY': API_KEY,
      'YAYA-API-TIMESTAMP': timestamp,
      'YAYA-API-SIGN': signature,
    };
 
    const requestUrl = `${YAYA_BASE_URL}${signingEndpoint}?account_name=${finalAccountName}`;

  
    const response = await fetch(requestUrl, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json();
      return res.status(response.status).json(errorData);
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error('Error fetching transactions by user:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


app.post('/api/transactions/search', async (req, res) => {
  try {
    const requestBody = req.body;

    if (!requestBody || Object.keys(requestBody).length === 0) {
      return res.status(400).json({ error: 'Request body is required for a search' });
    }

    const timestamp = 30000;
    const endpoint = '/api/en/transaction/search';
    const method = 'POST';
    const body = JSON.stringify(requestBody); // The body must be a JSON string for the signature

    const signature = signMessage(timestamp, method, endpoint, body);

    const headers = {
      'YAYA-API-KEY': API_KEY,
      'YAYA-API-TIMESTAMP': timestamp,
      'YAYA-API-SIGN': signature,
      'Content-Type': 'application/json', // Required for POST request with a body
    };

    // Forward the request to the YaYa API
    const response = await fetch(`${YAYA_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body,
    });

    if (!response.ok) {
      const errorData = await response.json();
      return res.status(response.status).json(errorData);
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error('Error searching transactions:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Endpoint to get the current default user
app.get('/api/current-user', (req, res) => {
  res.json({ currentUser: YAYA_CURRENT_USER });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});