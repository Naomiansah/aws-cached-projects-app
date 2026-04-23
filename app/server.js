const express = require('express');
const mysql = require('mysql2');
const redis = require('redis');

const app = express();
const PORT = 80;
const client = redis.createClient({
  url: 'rediss://projects-redis-c278fe.serverless.use1.cache.amazonaws.com:6379',
  socket: {
    tls: true
  }
});

client.on('error', (err) => {
  console.error('Redis error:', err);
});

(async () => {
  await client.connect();
  console.log('Connected to Redis!');
})();




app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});






// MySQL connection
const db = mysql.createConnection({
  host: 'cached-projects-db.c6vyakc6win3.us-east-1.rds.amazonaws.com',
  user: 'admin',
  password: 'kwabena123',
  database: 'projectsdb'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to RDS MySQL!');
});

// Redis connection
const redisClient = redis.createClient({
  socket: {
    host: 'projects-redis-c278fe.serverless.use1.cache.amazonaws.com',
    port: 6379
  }
});

redisClient.connect()
  .then(() => console.log('Connected to Redis!'))
  .catch((err) => console.error('Redis connection error:', err));


app.get('/projects', async (req, res) => {
  try {
    const cachedData = await client.get('projects');

    if (cachedData) {
      console.log('Serving from Redis');
      return res.json(JSON.parse(cachedData));
    }

    db.query('SELECT * FROM projects', async (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Database error');
      }

      await client.setEx('projects', 60, JSON.stringify(results));

      console.log('Serving from MySQL');
      res.json(results);
    });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error');
  }
});
