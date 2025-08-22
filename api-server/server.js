const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/products');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API server is running' });
});

// app.listen(PORT, () => {
//   console.log(`API server running on port ${PORT}`);
// });

// const express = require('express');
// const cors = require('cors');

// const app = express();
// const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Sample data
const products = [
  { id: 1, name: 'Laptop Pro', description: 'High-performance laptop for professionals', price: 1299.99 },
  { id: 2, name: 'Wireless Headphones', description: 'Premium noise-canceling headphones', price: 299.99 },
  { id: 3, name: 'Smart Watch', description: 'Fitness and health tracking smartwatch', price: 399.99 },
  { id: 4, name: 'Gaming Mouse', description: 'Precision gaming mouse with RGB lighting', price: 79.99 },
  { id: 5, name: 'Mechanical Keyboard', description: 'Tactile mechanical keyboard for typing enthusiasts', price: 149.99 },
  { id: 6, name: 'USB-C Hub', description: 'Multi-port USB-C hub with HDMI and charging', price: 89.99 }
];

const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', joinedDate: '2023-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', joinedDate: '2023-02-20' },
  { id: 3, name: 'Carol Williams', email: 'carol@example.com', role: 'Manager', joinedDate: '2023-03-10' },
  { id: 4, name: 'David Brown', email: 'david@example.com', role: 'User', joinedDate: '2023-04-05' },
  { id: 5, name: 'Eva Davis', email: 'eva@example.com', role: 'Admin', joinedDate: '2023-05-12' }
];

// Routes
app.get('/api/health', (req, res) => {
  console.log('Health check requested');
  res.json({ status: 'OK', message: 'API server is running', timestamp: new Date().toISOString() });
});

app.get('/api/products', (req, res) => {
  console.log('Products requested');
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

app.get('/api/users', (req, res) => {
  console.log('Users requested');
  res.json(users);
});

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
});

// Start server
const portfinder = require('portfinder');

portfinder.getPortPromise({ port: process.env.PORT || 5001 }) // start at 5001
  .then(port => {
    const server = app.listen(port, () => {
      console.log(`🚀 API server running on port ${port}`);
      console.log(`📡 Health check: http://localhost:${port}/api/health`);
      console.log(`📦 Products: http://localhost:${port}/api/products`);
      console.log(`👥 Users: http://localhost:${port}/api/users`);

      console.log('\n🌐 Frontend UIs:');
      console.log('🔗 Shell App: http://localhost:3001/');
      console.log('🔗 Unified App via NGINX: http://localhost:3000/\n');
    });

    // Graceful shutdown inside .then where `server` is defined
    process.on('SIGINT', () => {
      server.close(() => {
        console.log("👋 API server stopped");
        process.exit(0);
      });
    });
  })
  .catch(err => {
    console.error("❌ Could not find an open port:", err);
    process.exit(1);
  });
