const express = require('express');
const cors = require('cors');
const sweetRoutes = require('./routes/sweetRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/sweets', sweetRoutes);

app.get('/', (req, res) => {
  res.send('Sweet Shop Backend Running 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
