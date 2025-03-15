const archiver = require('archiver');
const Patient = require('../models/project.model');
const ZipRecord = require('../models/zip.model');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');




const crypto = require('crypto');

function generateUniqueID() {
  return crypto.randomBytes(3).toString('hex').toUpperCase(); // Generates a 6-character alphanumeric string
}

exports.generateFiles = async (req, res) => {
  try {
    const zipID = new mongoose.Types.ObjectId().toString(); // Generate unique zip ID
    await ZipRecord.create({ zipID }); // Save zip record

    const zipFolder = path.join(__dirname, '../uploads/zips');
    const zipFilePath = path.join(zipFolder, `patients_data_${zipID}.zip`);

    // Ensure the folder exists
    if (!fs.existsSync(zipFolder)) {
      fs.mkdirSync(zipFolder, { recursive: true });
    }

    const output = fs.createWriteStream(zipFilePath);
    const zip = archiver('zip', { zlib: { level: 9 } });

    zip.pipe(output);

    const randomNames = ['Amit', 'Priya', 'Rahul', 'Neha', 'Vikram', 'Sanya'];
    const randomOccupations = ['Doctor', 'Engineer', 'Teacher', 'Artist', 'Businessman'];
    const randomMaritalStatus = ['Single', 'Married', 'Divorced', 'Widowed'];
    const randomLanguages = ['Hindi', 'English', 'Marathi', 'Tamil', 'Gujarati'];
    const randomTreatments = ['General Checkup', 'Surgery', 'Therapy', 'Emergency Care'];
    const randomImagingTests = ['X-ray', 'CT Scan', 'MRI', 'Ultrasound'];
    const randomAllergies = ['No Allergy', 'Food Allergy', 'Medication Allergy', 'Dust Allergy'];
    const randomDoctors = ['Dr. Sharma', 'Dr. Gupta', 'Dr. Verma', 'Dr. Reddy'];

    let allPatients = [];

    for (let i = 1; i <= 10; i++) {
      let fileContent = '';

      for (let j = 1; j <= 18; j++) {
        const data = {
          _id: new mongoose.Types.ObjectId().toString(),
          patientID: generateUniqueID(),
          visitID: generateUniqueID(),
          patientName: randomNames[Math.floor(Math.random() * randomNames.length)],
          dob: new Date().toISOString().split('T')[0],
          age: Math.floor(18 + Math.random() * 60),
          sex: ['Male', 'Female'][Math.floor(Math.random() * 2)],
          contactNumber: `+91${Math.floor(1000000000 + Math.random() * 9000000000)}`,
          maritalStatus: randomMaritalStatus[Math.floor(Math.random() * randomMaritalStatus.length)],
          occupation: randomOccupations[Math.floor(Math.random() * randomOccupations.length)],
          nationality: 'Indian',
          language: randomLanguages[Math.floor(Math.random() * randomLanguages.length)],
          address: 'Delhi, India',
          emergencyContactName: 'Emergency Contact',
          patientCategory: ['Outpatient', 'Inpatient', 'Emergency'][Math.floor(Math.random() * 3)],
          treatment: randomTreatments[Math.floor(Math.random() * randomTreatments.length)],
          imagingTests: randomImagingTests[Math.floor(Math.random() * randomImagingTests.length)],
          allergies: randomAllergies[Math.floor(Math.random() * randomAllergies.length)],
          medicineID: generateUniqueID(),
          insurancePolicyNumber: `INS${Math.floor(100000 + Math.random() * 900000)}`,
          paymentProcedure: ['Credit Card', 'Cash', 'Insurance Claim'][Math.floor(Math.random() * 3)],
          paymentTransactionID: `TXN${Math.floor(100000 + Math.random() * 900000)}`,
          hospitalBill: null,
          patientMedicineBill: null,
          totalInsurancePayout: null,
          totalInsurancePayoutWords: null,
          consent: 'I hereby consent to the collection and use of my personal and medical information for treatment.',
          servicePackageNo: `SP${Math.floor(10000 + Math.random() * 90000)}`,
          specialistInstructions: 'Follow-up required',
          doctorName: randomDoctors[Math.floor(Math.random() * randomDoctors.length)],
        };

        allPatients.push(data);
        fileContent += JSON.stringify(data, null, 2) + '\n\n';
      }

      zip.append(fileContent, { name: `file_${i}.txt` });
    }

    await Patient.insertMany(allPatients);

    // Finalize ZIP before sending response
    zip.finalize();

    output.on('close', async () => {
      console.log(`✅ ZIP file created successfully: ${zipFilePath}`);
      res.status(200).json({
        success: true,
        message: 'ZIP file generated successfully',
        zipID,
        downloadUrl: `/api/downloadZip/${zipID}`,
      });
    });

    zip.on('error', (err) => {
      console.error('❌ ZIP file error:', err);
      if (!res.headersSent) {
        res.status(500).json({ success: false, error: 'Failed to create ZIP file.' });
      }
    });

  } catch (error) {
    console.error('❌ Server Error:', error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};



exports.downloadZip = async (req, res) => {
  try {
    const { zipID } = req.params;

    if (!zipID) {
      return res.status(400).json({ success: false, message: 'Zip ID is required' });
    }

    const zipRecord = await ZipRecord.findOne({ zipID });
    if (!zipRecord) {
      return res.status(404).json({ success: false, message: 'Zip file not found in database' });
    }

    const filePath = path.join(__dirname, '../uploads/zips', `patients_data_${zipID}.zip`);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ success: false, message: 'File does not exist on server' });
    }

    // Set headers to trigger automatic download
    res.setHeader('Content-Disposition', `attachment; filename=patients_data_${zipID}.zip`);
    res.setHeader('Content-Type', 'application/zip');

    // Create a read stream and pipe it to response
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);

  } catch (error) {
    console.error('Download error:', error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};






exports.getAllZipRecords = async (req, res) => {
  try {
    const zipRecords = await ZipRecord.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, zipRecords });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


exports.deleteZipData = async (req, res) => {
  try {
    const { zipID } = req.params;

    if (!zipID) {
      return res.status(400).json({ success: false, message: "zipID is required" });
    }

    // Check if ZIP record exists
    const zipRecord = await ZipRecord.findOne({ zipID });
    if (!zipRecord) {
      return res.status(404).json({ success: false, message: "ZIP record not found" });
    }

    // Delete associated patients
    await Patient.deleteMany({ zipID });

    // Delete ZIP record from database
    await ZipRecord.findOneAndDelete({ zipID });

    // Delete ZIP file from storage
    const zipFolder = path.join(__dirname, '../uploads/zips');
    const zipFilePath = path.join(zipFolder, `patients_data_${zipID}.zip`);

    if (fs.existsSync(zipFilePath)) {
      fs.unlinkSync(zipFilePath);
      console.log(`✅ ZIP file deleted: ${zipFilePath}`);
    }

    res.status(200).json({ success: true, message: "ZIP data and associated records deleted successfully" });
  } catch (error) {
    console.error('❌ Error deleting ZIP:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

