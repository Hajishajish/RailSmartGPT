const express = require("express");
const router = express.Router();

// Demo translation dictionary
const translations = {
  "Where is the washroom?": {
    english: "Where is the washroom?",
    telugu: "వాష్‌రూమ్ ఎక్కడ ఉంది?",
    hindi: "शौचालय कहाँ है?"
  },
  "Where is Platform 1?": {
    english: "Where is Platform 1?",
    telugu: "ప్లాట్‌ఫారమ్ 1 ఎక్కడ ఉంది?",
    hindi: "प्लेटफॉर्म 1 कहाँ है?"
  },
  "I need help": {
    english: "I need help",
    telugu: "నాకు సహాయం కావాలి",
    hindi: "मुझे मदद चाहिए"
  }
};

// POST /api/language/translate
router.post("/translate", (req, res) => {
  const { message, language } = req.body;

  if (!message || !language) {
    return res.status(400).json({
      success: false,
      message: "Please provide message and language."
    });
  }

  const result = translations[message];

  if (!result || !result[language.toLowerCase()]) {
    return res.status(404).json({
      success: false,
      message: "Translation not available in this demo."
    });
  }

  res.json({
    success: true,
    originalMessage: message,
    translatedMessage: result[language.toLowerCase()]
  });
});

module.exports = router;