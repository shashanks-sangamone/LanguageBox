const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

const WORDS_DATA = [
  'CAT', 'DOG', 'BAT', 'RAT', 'HAT', 'MAT', 'FAT', 'SAT',
  'EAT', 'TEA', 'SEA', 'PEA', 'BEE', 'SEE', 'TEE', 'LEE',
  'RUN', 'SUN', 'FUN', 'BUN', 'GUN', 'PUN', 'NUN',
  'RED', 'BED', 'LED', 'FED', 'WED', 'SLED',
  'BIG', 'DIG', 'FIG', 'PIG', 'WIG', 'JIG', 'ZIG',
  'TOP', 'POP', 'MOP', 'LOP', 'HOP', 'COP', 'FOP',
  'CAR', 'BAR', 'FAR', 'JAR', 'WAR', 'TAR', 'STAR',
  'BOOK', 'LOOK', 'COOK', 'TOOK', 'HOOK',
  'TREE', 'FREE', 'BEE', 'SEE', 'TEE',
  'WATER', 'MOTHER', 'FATHER', 'SISTER', 'BROTHER',
  'APPLE', 'GRAPE', 'HOUSE', 'MOUSE', 'TRAIN',
  'SCHOOL', 'LEARN', 'STUDY', 'TEACH', 'READ',
  'PLAY', 'WORK', 'HELP', 'WALK', 'TALK',
  'HAPPY', 'SAD', 'GOOD', 'BAD', 'BIG', 'SMALL',
  'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN',
  'ASTONISHMENT', 'EXTRAORDINARY', 'BEAUTIFUL', 'WONDERFUL', 'INTERESTING',
  'MADAM', 'LEVEL', 'RADAR', 'CIVIC', 'EYE', 'OO', 'ROTATOR',
  'HELLO', 'WORLD', 'TEST', 'CODE', 'LEARN', 'STUDY', 'PRACTICE',
  'MANY', 'MORE', 'MOST', 'MUCH', 'LITTLE', 'LESS', 'LEAST',
  'TIME', 'SOME', 'COME', 'HOME', 'NAME', 'SAME', 'GAME',
  'THINK', 'BLINK', 'DRINK', 'STINK', 'SWINK', 'CHINK',
  'GAME', 'FAME', 'LAME', 'SAME', 'NAME', 'TAME', 'SHAME',
  'HAVE', 'GAVE', 'SAVE', 'WAVE', 'CAVE', 'PAVE', 'BRAVE',
  'MAKE', 'TAKE', 'LAKE', 'FAKE', 'WAKE', 'BAKE', 'CAKE',
  'GIVE', 'LIVE', 'DIVE', 'HIVE', 'FIVE', 'SIVE',
  'LIKE', 'BIKE', 'DIKE', 'PIKE', 'STRIKE', 'MIKE', 'MIKE',
  'LOVE', 'MOVE', 'DOVE', 'SHOVE', 'GLOVE', 'OF', 'ROVE',
  'GO', 'NO', 'SO', 'TO', 'DO', 'WHO', 'TWO',
  'YES', 'NO', 'MAY', 'SAY', 'PAY', 'DAY', 'WAY', 'RAY',
  'WHY', 'TRY', 'FLY', 'DRY', 'CRY', 'PRY', 'SPY',
  'SHE', 'THE', 'ME', 'WE', 'BE', 'HE', 'DE',
  'ALL', 'BALL', 'CALL', 'FALL', 'HALL', 'WALL', 'TALL', 'SMALL',
  'CAN', 'MAN', 'PAN', 'RAN', 'TAN', 'VAN', 'PLAN', 'SCAN',
  'PEN', 'HEN', 'TEN', 'MEN', 'DEN', 'KEN', 'ZEN', 'WHEN',
  'HOT', 'POT', 'DOT', 'LOT', 'NOT', 'GOT', 'ROT', 'SPOT',
  'CUT', 'NUT', 'CUT', 'PUT', 'BUT', 'GUT', 'RUT', 'SHUT',
  'CAR', 'JAR', 'FAR', 'BAR', 'PAR', 'TAR', 'STAR', 'WAR',
  'CAR', 'EAR', 'HEAR', 'NEAR', 'DEAR', 'FEAR', 'TEAR', 'WEAR',
  'EAR', 'YEAR', 'GEAR', 'CHEER', 'CLEAR', 'NEAR', 'FEAR'
];

router.get('/all', async (req, res) => {
  try {
    res.json(WORDS_DATA);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch words' });
  }
});

router.get('/by-len-alpha', async (req, res) => {
  try {
    const { length, alpha } = req.query;
    
    if (!length || !alpha) {
      return res.status(400).json({ error: 'Length and alpha parameters required' });
    }

    const filtered = WORDS_DATA.filter(word => 
      word.length === parseInt(length) && 
      word.toLowerCase().startsWith(alpha.toLowerCase())
    );

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ error: 'Failed to filter words' });
  }
});

router.get('/search', async (req, res) => {
  try {
    const { q, limit } = req.query;
    
    if (!q || q.length < 2) {
      return res.status(400).json({ error: 'Query must be at least 2 characters' });
    }

    const filtered = WORDS_DATA.filter(word => 
      word.toLowerCase().startsWith(q.toLowerCase())
    ).slice(0, parseInt(limit) || 10);

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search words' });
  }
});

module.exports = router;
