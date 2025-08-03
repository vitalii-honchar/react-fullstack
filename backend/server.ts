import express from 'express';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3000;

// API endpoint
app.get('/api/hello', (_, res) => {
  res.json({ message: 'Hello from Express!' });
});

// Serve frontend
// const distPath = path.join(__dirname, '..', 'frontend', 'dist');
// app.use(express.static(distPath));

// app.get('*', (_, res) => {
//   res.sendFile(path.join(distPath, 'index.html'));
// });

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
