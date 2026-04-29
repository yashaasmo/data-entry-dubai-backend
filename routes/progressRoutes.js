// softwaredataentryBackend/routes/progressRoutes.js
const express = require('express');
const router = express.Router();
const { authenticate, isUser } = require('../middleware/auth');
const UserProgress = require('../models/UserProgress');

router.use(authenticate, isUser);

// @route   POST api/progress/save-progress
// @desc    यूजर की फॉर्म प्रोग्रेस को सेव या अपडेट करें
// @access  Private (User)
router.post('/save-progress', async (req, res) => {
  console.log("\n--- Save Progress API ---");
  try {
    const { fileName, userVisitId, fileData, formData, currentFormIndex } = req.body;
    const userId = req.user.id;

    if (!fileName || !userVisitId || !fileData || !formData || currentFormIndex === undefined) {
      return res.status(400).json({ success: false, message: "प्रोग्रेस डेटा के लिए आवश्यक जानकारी गायब है।" });
    }

    let progress = await UserProgress.findOneAndUpdate(
      { userId, userVisitId }, // userId और userVisitId के आधार पर क्वेरी करें
      { fileName, fileData, formData, currentFormIndex },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({ success: true, message: "प्रोग्रेस सफलतापूर्वक सेव की गई", data: progress });

  } catch (error) {
    console.error("save-progress में त्रुटि:", error);
    res.status(500).json({ success: false, message: "इंटरनल सर्वर एरर", error: error.message });
  }
});

// @route   GET api/progress/get-progress/:userVisitId
// @desc    एक विशिष्ट userVisitId के लिए यूजर की प्रोग्रेस प्राप्त करें
// @access  Private (User)
router.get('/get-progress/:userVisitId', async (req, res) => {
    console.log("\n--- Get Progress API ---");
    try {
        const { userVisitId } = req.params;
        const userId = req.user.id;

        const progress = await UserProgress.findOne({ userId, userVisitId });

        if (!progress) {
            return res.status(404).json({ success: false, message: "इस विजिट के लिए कोई प्रोग्रेस नहीं मिली।" });
        }

        res.status(200).json({ success: true, data: progress });

    } catch (error) {
        console.error("get-progress में त्रुटि:", error);
        res.status(500).json({ success: false, message: "इंटरनल सर्वर एरर", error: error.message });
    }
});

// <<< NEW API: fileName के आधार पर प्रोग्रेस प्राप्त करें
// @route   GET api/progress/get-progress-by-filename
// @desc    यूजर और फाइलनेम के आधार पर प्रोग्रेस प्राप्त करें
// @access  Private (User)
router.get('/get-progress-by-filename', async (req, res) => {
  console.log("\n--- Get Progress by Filename API ---");
  try {
    const { fileName } = req.query; // Query parameter से fileName प्राप्त करें
    const userId = req.user.id;

    if (!fileName) {
      return res.status(400).json({ success: false, message: "fileName आवश्यक है।" });
    }

    const progress = await UserProgress.findOne({ userId, fileName });

    if (!progress) {
      return res.status(404).json({ success: false, message: "इस फाइल के लिए कोई प्रोग्रेस नहीं मिली।" });
    }

    res.status(200).json({ success: true, data: progress });

  } catch (error) {
    console.error("get-progress-by-filename में त्रुटि:", error);
    res.status(500).json({ success: false, message: "इंटरनल सर्वर एरर", error: error.message });
  }
});


// @route   DELETE api/progress/delete-progress/:userVisitId
// @desc    एक विशिष्ट userVisitId के लिए यूजर की प्रोग्रेस डिलीट करें
// @access  Private (User)
router.delete('/delete-progress/:userVisitId', async (req, res) => {
    console.log("\n--- Delete Progress API ---");
    try {
        const { userVisitId } = req.params;
        const userId = req.user.id;

        const result = await UserProgress.deleteOne({ userId, userVisitId });

        if (result.deletedCount === 0) {
            return res.status(404).json({ success: false, message: "इस विजिट के लिए डिलीट करने हेतु कोई प्रोग्रेस नहीं मिली।" });
        }

        res.status(200).json({ success: true, message: "प्रोग्रेस सफलतापूर्वक डिलीट की गई।" });

    } catch (error) {
        console.error("delete-progress में त्रुटि:", error);
        res.status(500).json({ success: false, message: "इंटरनल सर्वर एरर", error: error.message });
    }
});

module.exports = router;