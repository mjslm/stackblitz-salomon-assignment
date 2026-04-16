const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const heroes = [
  {
    id: 1,
    name: 'Li Bai',
    role: 'Assassin',
    difficulty: 'Hard',
  },
  {
    id: 2,
    name: 'Angela',
    role: 'Mage',
    difficulty: 'Easy',
  },
  {
    id: 3,
    name: 'Arthur',
    role: 'Tank',
    difficulty: 'Easy',
  },
  {
    id: 4,
    name: 'Zhao Yun',
    role: 'Fighter',
    difficulty: 'Medium',
  },
  {
    id: 5,
    name: 'Diao Chan',
    role: 'Mage',
    difficulty: 'Medium',
  },
  {
    id: 6,
    name: 'Sun Wukong',
    role: 'Assassin',
    difficulty: 'Hard',
  },
];
