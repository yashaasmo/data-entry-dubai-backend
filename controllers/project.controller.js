



// const mongoose = require('mongoose');
// const archiver = require('archiver');
// const fs = require('fs');
// const path = require('path');
// const crypto = require('crypto');

// // सुनिश्चित करें कि ये मॉडल सही रास्तों से इम्पोर्ट हो रहे हैं
// const Patient = require('../models/project.model'); // आपका Patient मॉडल
// const ZipRecord = require('../models/zip.model'); // आपका ZipRecord मॉडल
// const GeneratedFileNames = require('../models/GeneratedFileNames'); // नया GeneratedFileNames मॉडल

// // हर फाइल के लिए अद्वितीय ID बनाने का फंक्शन
// function generateUniqueID() {
//     const alphanumericChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
//     const specialSymbols = ['@', '#', '$', '%']; // Allowed symbols
//     const totalLength = 16;

//     const numSymbols = Math.random() < 0.5 ? 2 : 3;
//     const numAlphanumeric = totalLength - numSymbols;

//     let charPool = [];

//     for (let i = 0; i < numAlphanumeric; i++) {
//         charPool.push(alphanumericChars.charAt(Math.floor(Math.random() * alphanumericChars.length)));
//     }

//     for (let i = 0; i < numSymbols; i++) {
//         charPool.push(specialSymbols[Math.floor(Math.random() * specialSymbols.length)]);
//     }

//     for (let i = charPool.length - 1; i > 0; i--) {
//         const j = Math.floor(Math.random() * (i + 1));
//         [charPool[i], charPool[j]] = [charPool[j], charPool[i]];
//     }

//     return charPool.join('');
// }

// // ✅ New function: DB से confirm करो कि Patient ID unique है
// async function generateUniquePatientID() {
//   let newId;
//   let exists = true;

//   while (exists) {
//     newId = generateUniqueID();
//     // Patient मॉडल का उपयोग करके जांच करें
//     exists = await Patient.exists({ patientID: newId });
//   }
//   return newId;
// }

// // exports.generateFiles = async (req, res) => {
// //   try {
// //     // 1. एक कस्टम zipID स्ट्रिंग बनाएँ (जो ZIP फ़ाइल के नाम और ZipRecord के 'zipID' फ़ील्ड के लिए उपयोग होगी)
// //     const customZipID = new mongoose.Types.ObjectId().toString(); 
    
// //     // 2. नया ZipRecord बनाएँ. अब इसमें txtFilesMetadata एरे नहीं होगा
// //     await ZipRecord.create({ zipID: customZipID }); 

// //     const zipFolder = path.join(__dirname, '../uploads/zips');
// //     const zipFilePath = path.join(zipFolder, `patients_data_${customZipID}.zip`); // ZIP फ़ाइल के नाम में customZipID का उपयोग करें

// //     if (!fs.existsSync(zipFolder)) {
// //       fs.mkdirSync(zipFolder, { recursive: true });
// //     }

// //     const output = fs.createWriteStream(zipFilePath);
// //     const zip = archiver('zip', { zlib: { level: 9 } });

// //     zip.pipe(output);

// //     // --- Data Setup --- (यह हिस्सा पहले जैसा ही रहेगा)
// //         const randomInstructions = [
// //         'Follow-up in 2 weeks.', 
// //         'Take medication strictly with meals.', 
// //         'Complete bed rest for 3 days is mandatory.', 
// //         'Avoid heavy lifting for one month.', 
// //         'Drink at least 8 glasses of water daily.',
// //         'Monitor blood pressure twice a day.',
// //         'Apply ice pack to the affected area for 15 minutes.',
// //         'No driving for the next 24 hours.',
// //         'Report any unusual symptoms immediately.'
// //     ];

// //     const randomConsentTemplates = [
// //         "I, the undersigned, hereby authorize {{doctorName}} and their designated assistants to perform the necessary medical procedures and treatments. I confirm that I have been fully informed about the nature of the treatment, the potential risks, benefits, and alternative options. I have had the opportunity to ask questions, and all my questions have been answered to my satisfaction. I understand that there are no guarantees regarding the outcome of the treatment.",
// //         "By signing this document, I voluntarily consent to the medical care, tests, and treatments ordered by {{doctorName}}. I acknowledge that the practice of medicine is not an exact science and that no guarantees have been made to me about the results of the treatment. I understand my right to refuse treatment and have chosen to proceed. This consent will remain valid until I revoke it in writing.",
// //         "I grant full consent to {{doctorName}} and the hospital staff to provide and perform such medical or surgical procedures, including anesthesia, as deemed necessary or advisable for my well-being. I have read and understood this form, and I am aware that I am giving up certain rights by signing it. I consent to the use of my de-identified data for medical research and quality improvement purposes."
// //     ];

// //     const medicalScenarios = [
// //       { specialty: 'Cardiology', treatments: ['Heart Bypass', 'Angioplasty', 'Stent Placement', 'Pacemaker Implantation', 'Cardiac Ablation'], imagingTests: ['ECG', 'Echocardiogram', 'Coronary Angiogram', 'Cardiac MRI', 'Stress Test'], possibleCategories: ['Inpatient', 'Emergency'] },
// //       { specialty: 'Orthopedics', treatments: ['Knee Replacement', 'Hip Replacement', 'Fracture Repair', 'Arthroscopic Surgery', 'Spinal Fusion'], imagingTests: ['X-Ray', 'MRI Scan', 'CT Scan', 'Bone Density Test', 'Discography'], possibleCategories: ['Inpatient', 'Outpatient'] },
// //       { specialty: 'Dentistry', treatments: ['Dental Surgery', 'Root Canal Therapy', 'Wisdom Tooth Extraction', 'Dental Implants', 'Gum Grafting'], imagingTests: ['Dental X-Ray', 'CBCT Scan', 'Panoramic Radiograph'], possibleCategories: ['Outpatient'] },
// //       { specialty: 'Neurology', treatments: ['Brain Tumor Removal', 'Spinal Decompression', 'Epilepsy Management', 'Stroke Care', 'Deep Brain Stimulation'], imagingTests: ['MRI of Brain', 'EEG', 'CT Scan of Head', 'Lumbar Puncture', 'Nerve Conduction Study'], possibleCategories: ['Inpatient', 'Emergency'] },
// //       { specialty: 'General/Emergency', treatments: ['Appendectomy', 'Gallbladder Removal', 'Wound Debridement', 'IV Fluid Administration', 'Hernia Repair'], imagingTests: ['Ultrasound', 'X-Ray', 'Basic Blood Panel', 'CT Abdomen', 'Laparoscopy'], possibleCategories: ['Emergency', 'Inpatient'] },
// //     ];
// //     const maleNames = ['John', 'William', 'James', 'Charles', 'George', 'Joseph', 'Thomas', 'Henry', 'Robert', 'Michael', 'David', 'Richard', 'Daniel', 'Paul', 'Mark', 'Donald', 'Steven', 'Edward', 'Brian', 'Kevin'];
// //     const femaleNames = ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Nancy', 'Lisa', 'Margaret', 'Betty', 'Sandra', 'Ashley', 'Kimberly', 'Emily', 'Donna', 'Michelle'];
// //     const maleTitles = ['Mr.'];
// //     const femaleTitles = ['Mrs.', 'Ms.',];
// //     const randomSurnames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
// //     const randomOccupations = ['Software Engineer', 'Nurse', 'Carpenter', 'Designer', 'Pilot', 'Teacher', 'Accountant', 'Chef', 'Police Officer', 'Firefighter', 'Mechanic', 'Electrician', 'Plumber', 'Lawyer', 'Doctor', 'Scientist', 'Writer', 'Artist', 'Musician', 'Athlete'];
    
// //     const locationData = [
// //       { country: 'USA', cities: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'], pincodePrefix: '10', countryCode: '+1', languages: ['English', 'Spanish'] },
// //       { country: 'UK', cities: ['London', 'Birmingham', 'Glasgow', 'Liverpool', 'Bristol', 'Manchester', 'Sheffield', 'Leeds', 'Edinburgh', 'Leicester'], pincodePrefix: 'SW1A', countryCode: '+44', languages: ['English'] },
// //       { country: 'Canada', cities: ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton', 'Ottawa', 'Mississauga', 'Winnipeg', 'Hamilton', 'Quebec City'], pincodePrefix: 'M5A', countryCode: '+1', languages: ['English', 'French'] },
// //       { country: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Cranbourne', 'Canberra', 'Wollongong', 'Geelong'], pincodePrefix: '2', countryCode: '+61', languages: ['English'] }
// //     ];
    
// //     const randomStreetNames = ['Main St', 'Oak Ave', 'Park St', 'Pine St', 'Maple Ave', 'Cedar Ln', 'Elm St', 'Washington St', 'Lake St', 'Hillside Ave', 'Broadway', 'King St', 'Queen St', 'Church Rd', 'High St', 'Victoria Rd', 'Sunset Blvd', 'Abbey Road', 'Baker Street', 'Oxford Street'];
// //     const randomHouseNames = ['The Willows', 'Oak House', 'Rose Cottage', 'The Hollies', 'Orchard House', 'The Laurels', 'Meadow View', 'The Beeches', 'Sunset Villa', 'Primrose Cottage', 'The Pines', 'Holly House', 'The Gables', 'White House', 'Green Gables', 'Sunnyside', 'Highfield', 'The Old Rectory', 'Fairview',       ];
// //     const randomMaritalStatus = ['Single', 'Married', 'Divorced', 'Widowed', 'Separated'];
// //     const randomAllergies = ['No Known Allergy', 'Peanuts', 'Pollen', 'Shellfish', 'Penicillin', 'Dust Mites', 'Latex', 'Soy', 'Gluten'];
// //     const emergencyRelationships = ['Spouse', 'Parent', 'Sibling', 'Friend', 'Child', 'Partner', 'Guardian'];
   
// //     const paymentOptions = [
// //       'Debit Card (Visa)', 'Credit Card (Visa)', 'Debit Card (Mastercard)',
// //       'Credit Card (Mastercard)', 'Credit Card (American Express)', 'Debit Card (Maestro)',
// //     ];

// //     let allPatients = []; // यह Patient कलेक्शन में डाले जाने वाले डेटा के लिए है

// //     for (let i = 1; i <= 10; i++) {
// //       let fileContent = '';
// //       const uniqueTxtFileName = `PATIENT_DATA_${generateUniqueID()}.txt`; 
// //       const uniqueTxtFileId = generateUniqueID(); 
      
// //       // 3. हर TXT फ़ाइल के लिए GeneratedFileNames कलेक्शन में एक नया डॉक्यूमेंट बनाएँ
// //       await GeneratedFileNames.create({
// //           fileName: uniqueTxtFileName,
// //           fileId: uniqueTxtFileId,
// //           zipID: customZipID // यह इस फ़ाइल को संबंधित ZIP से लिंक करता है
// //       });

// //       for (let j = 1; j <= 18; j++) {
        
// //         const scenario = medicalScenarios[Math.floor(Math.random() * medicalScenarios.length)];
// //         const treatment = scenario.treatments[Math.floor(Math.random() * scenario.treatments.length)];
// //         const imagingTest = scenario.imagingTests[Math.floor(Math.random() * scenario.imagingTests.length)];
// //         const patientCategory = scenario.possibleCategories[Math.floor(Math.random() * scenario.possibleCategories.length)];
// //         const doctorName = `Dr. ${[...maleNames, ...femaleNames][Math.floor(Math.random() * 40)]} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
// //         const sex = ['Male', 'Female'][Math.floor(Math.random() * 2)];
        
// //         let patientName;
// //         if (sex === 'Male') {
// //             const title = maleTitles[Math.floor(Math.random() * maleTitles.length)];
// //             const name = maleNames[Math.floor(Math.random() * maleNames.length)];
// //             patientName = `${title} ${name} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
// //         } else {
// //             const title = femaleTitles[Math.floor(Math.random() * femaleTitles.length)];
// //             const name = femaleNames[Math.floor(Math.random() * femaleNames.length)];
// //             patientName = `${title} ${name} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
// //         }

// //         const shuffledInstructions = [...randomInstructions].sort(() => 0.5 - Math.random());
// //         const instructionsCount = Math.floor(Math.random() * 2) + 2;
// //         const selectedInstructions = shuffledInstructions.slice(0, instructionsCount).join(', ');

// //         const consentTemplate = randomConsentTemplates[Math.floor(Math.random() * randomConsentTemplates.length)];
// //         const finalConsent = consentTemplate.replace('{{doctorName}}', doctorName);

// //         const location = locationData[Math.floor(Math.random() * locationData.length)];
// //         const city = location.cities[Math.floor(Math.random() * location.cities.length)];
// //         const country = location.country;
// //         const countryCode = location.countryCode;
// //         const patientLanguage = location.languages[Math.floor(Math.random() * location.languages.length)];
        
// //         const contactNumber = `${countryCode}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
// //         const emergencyContact = `${[...maleNames, ...femaleNames][Math.floor(Math.random() * 40)]} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]} (${emergencyRelationships[Math.floor(Math.random() * emergencyRelationships.length)]}) - ${countryCode}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
        
// //         const fullAddress = `${randomHouseNames[Math.floor(Math.random() * randomHouseNames.length)]}, House No. ${Math.floor(1 + Math.random() * 200)}, ${randomStreetNames[Math.floor(Math.random() * randomStreetNames.length)]}, ${city}, ${location.pincodePrefix}${Math.floor(100+Math.random()*900)}, ${country}`;
        
// //         const currentYear = new Date().getFullYear();
// //         const maxBirthYear = currentYear - 25;
// //         const minBirthYear = currentYear - 80;
// //         const birthYear = Math.floor(Math.random() * (maxBirthYear - minBirthYear + 1)) + minBirthYear;
// //         const birthMonth = Math.floor(Math.random() * 12);
// //         const birthDate = Math.floor(Math.random() * 28) + 1;
// //         const dobDate = new Date(birthYear, birthMonth, birthDate);
// //         const today = new Date();
// //         let age = currentYear - birthYear;
// //         if ( today.getMonth() < birthMonth || (today.getMonth() === birthMonth && today.getDate() < birthDate) ) {
// //           age -= 1;
// //         }

// //         const dataForDB = {
// //           patientID: await generateUniquePatientID(), 
// //           visitID: generateUniqueID(),
// //           patientName: patientName,
// //           dob: dobDate.toISOString().split('T')[0],
// //           age: age,
// //           sex: sex,
// //           contactNumber: contactNumber,
// //           maritalStatus: randomMaritalStatus[Math.floor(Math.random() * randomMaritalStatus.length)],
// //           occupation: randomOccupations[Math.floor(Math.random() * randomOccupations.length)],
// //           nationality: country,
// //           language: patientLanguage,
// //           address: fullAddress,
// //           emergencyContactName: emergencyContact,
// //           patientCategory: patientCategory,
// //           treatment: treatment,
// //           imagingTests: imagingTest,
// //           allergies: randomAllergies[Math.floor(Math.random() * randomAllergies.length)],
// //           medicineID: generateUniqueID(),
// //           insurancePolicyNumber: generateUniqueID(),
// //           paymentProcedure: paymentOptions[Math.floor(Math.random() * paymentOptions.length)],
// //           paymentTransactionID: generateUniqueID(),
// //           hospitalBill: Math.floor(10000 + Math.random() * 90000),
// //           patientMedicineBill: Math.floor(1000 + Math.random() * 9000),
// //           totalInsurancePayout: null,
// //           totalInsurancePayoutWords: null,
// //           servicePackageNo: generateUniqueID(),
// //           specialistInstructions: selectedInstructions,
// //           doctorName: doctorName,
// //           consent: finalConsent,
// //           txtFileName: uniqueTxtFileName, // Patient मॉडल में भी यह जानकारी स्टोर करें
// //           txtFileId: uniqueTxtFileId, // Patient मॉडल में भी यह जानकारी स्टोर करें
// //         };
        
// //         allPatients.push(dataForDB);
// //         const dataForFile = { ...dataForDB, hospitalBill: `$${dataForDB.hospitalBill}`, patientMedicineBill: `$${dataForDB.patientMedicineBill}` };
// //         fileContent += JSON.stringify(dataForFile, null, 2) + '\n\n';
// //       }
// //       zip.append(fileContent, { name: uniqueTxtFileName }); 
// //     }

// //     await Patient.insertMany(allPatients);

// //     zip.finalize();

// //     output.on('close', async () => {
// //       console.log(`✅ ZIP file created successfully: ${zipFilePath}`);
// //       // अब हमें ZipRecord को txtFilesMetadata के साथ अपडेट करने की आवश्यकता नहीं है
// //       res.status(200).json({ success: true, message: 'ZIP file generated successfully', zipID: customZipID, downloadUrl: `/api/downloadZip/${customZipID}` });
// //     });

// //     zip.on('error', (err) => {
// //       console.error('❌ ZIP file error:', err);
// //       if (!res.headersSent) { res.status(500).json({ success: false, error: 'Failed to create ZIP file.' }); }
// //     });

// //   } catch (error) {
// //     console.error('❌ Server Error:', error);
// //     if (!res.headersSent) { res.status(500).json({ success: false, error: error.message }); }
// //   }
// // };


// const randomInstructions = [
//         'Follow-up in 2 weeks.',
//         'Take medication strictly with meals.',
//         'Complete bed rest for 3 days is mandatory.',
//         'Avoid heavy lifting for one month.',
//         'Drink at least 8 glasses of water daily.',
//         'Monitor blood pressure twice a day.',
//         'Apply ice pack to the affected area for 15 minutes.',
//         'No driving for the next 24 hours.',
//         'Report any unusual symptoms immediately.'
//     ];

//     const randomConsentTemplates = [
//         "I, the undersigned, hereby authorize {{doctorName}} and their designated assistants to perform the necessary medical procedures and treatments. I confirm that I have been fully informed about the nature of the treatment, the potential risks, benefits, and alternative options. I have had the opportunity to ask questions, and all my questions have been answered to my satisfaction. I understand that there are no guarantees regarding the outcome of the treatment.",
//         "By signing this document, I voluntarily consent to the medical care, tests, and treatments ordered by {{doctorName}}. I acknowledge that the practice of medicine is not an exact science and that no guarantees have been made to me about the results of the treatment. I understand my right to refuse treatment and have chosen to proceed. This consent will remain valid until I revoke it in writing.",
//         "I grant full consent to {{doctorName}} and the hospital staff to provide and perform such medical or surgical procedures, including anesthesia, as deemed necessary or advisable for my well-being. I have read and understood this form, and I am aware that I am giving up certain rights by signing it. I consent to the use of my de-identified data for medical research and quality improvement purposes."
//     ];

//     const medicalScenarios = [
//       { specialty: 'Cardiology', treatments: ['Heart Bypass', 'Angioplasty', 'Stent Placement', 'Pacemaker Implantation', 'Cardiac Ablation'], imagingTests: ['ECG', 'Echocardiogram', 'Coronary Angiogram', 'Cardiac MRI', 'Stress Test'], possibleCategories: ['Inpatient', 'Emergency'] },
//       { specialty: 'Orthopedics', treatments: ['Knee Replacement', 'Hip Replacement', 'Fracture Repair', 'Arthroscopic Surgery', 'Spinal Fusion'], imagingTests: ['X-Ray', 'MRI Scan', 'CT Scan', 'Bone Density Test', 'Discography'], possibleCategories: ['Inpatient', 'Outpatient'] },
//       { specialty: 'Dentistry', treatments: ['Dental Surgery', 'Root Canal Therapy', 'Wisdom Tooth Extraction', 'Dental Implants', 'Gum Grafting'], imagingTests: ['Dental X-Ray', 'CBCT Scan', 'Panoramic Radiograph'], possibleCategories: ['Outpatient'] },
//       { specialty: 'Neurology', treatments: ['Brain Tumor Removal', 'Spinal Decompression', 'Epilepsy Management', 'Stroke Care', 'Deep Brain Stimulation'], imagingTests: ['MRI of Brain', 'EEG', 'CT Scan of Head', 'Lumbar Puncture', 'Nerve Conduction Study'], possibleCategories: ['Inpatient', 'Emergency'] },
//       { specialty: 'General/Emergency', treatments: ['Appendectomy', 'Gallbladder Removal', 'Wound Debridement', 'IV Fluid Administration', 'Hernia Repair'], imagingTests: ['Ultrasound', 'X-Ray', 'Basic Blood Panel', 'CT Abdomen', 'Laparoscopy'], possibleCategories: ['Emergency', 'Inpatient'] },
//     ];
//     const maleNames = ['John', 'William', 'James', 'Charles', 'George', 'Joseph', 'Thomas', 'Henry', 'Robert', 'Michael', 'David', 'Richard', 'Daniel', 'Paul', 'Mark', 'Donald', 'Steven', 'Edward', 'Brian', 'Kevin'];
//     const femaleNames = ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Nancy', 'Lisa', 'Margaret', 'Betty', 'Sandra', 'Ashley', 'Kimberly', 'Emily', 'Donna', 'Michelle'];
//     const maleTitles = ['Mr.'];
//     const femaleTitles = ['Mrs.', 'Ms.',];
//     const randomSurnames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
//     const randomOccupations = ['Software Engineer', 'Nurse', 'Carpenter', 'Designer', 'Pilot', 'Teacher', 'Accountant', 'Chef', 'Police Officer', 'Firefighter', 'Mechanic', 'Electrician', 'Plumber', 'Lawyer', 'Doctor', 'Scientist', 'Writer', 'Artist', 'Musician', 'Athlete'];

//     const locationData = [
//       { country: 'USA', cities: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'], pincodePrefix: '10', countryCode: '+1', languages: ['English', 'Spanish'] },
//       { country: 'UK', cities: ['London', 'Birmingham', 'Glasgow', 'Liverpool', 'Bristol', 'Manchester', 'Sheffield', 'Leeds', 'Edinburgh', 'Leicester'], pincodePrefix: 'SW1A', countryCode: '+44', languages: ['English'] },
//       { country: 'Canada', cities: ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton', 'Ottawa', 'Mississauga', 'Winnipeg', 'Hamilton', 'Quebec City'], pincodePrefix: 'M5A', countryCode: '+1', languages: ['English', 'French'] },
//       { country: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Cranbourne', 'Canberra', 'Wollongong', 'Geelong'], pincodePrefix: '2', countryCode: '+61', languages: ['English'] }
//     ];

//     const randomStreetNames = ['Main St', 'Oak Ave', 'Park St', 'Pine St', 'Maple Ave', 'Cedar Ln', 'Elm St', 'Washington St', 'Lake St', 'Hillside Ave', 'Broadway', 'King St', 'Queen St', 'Church Rd', 'High St', 'Victoria Rd', 'Sunset Blvd', 'Abbey Road', 'Baker Street', 'Oxford Street'];
//     const randomHouseNames = ['The Willows', 'Oak House', 'Rose Cottage', 'The Hollies', 'Orchard House', 'The Laurels', 'Meadow View', 'The Beeches', 'Sunset Villa', 'Primrose Cottage', 'The Pines', 'Holly House', 'The Gables', 'White House', 'Green Gables', 'Sunnyside', 'Highfield', 'The Old Rectory', 'Fairview',       ];
//     const randomMaritalStatus = ['Single', 'Married', 'Divorced', 'Widowed', 'Separated'];
//     const randomAllergies = ['No Known Allergy', 'Peanuts', 'Pollen', 'Shellfish', 'Penicillin', 'Dust Mites', 'Latex', 'Soy', 'Gluten'];
//     const emergencyRelationships = ['Spouse', 'Parent', 'Sibling', 'Friend', 'Child', 'Partner', 'Guardian'];

//     const paymentOptions = [
//       'Debit Card (Visa)', 'Credit Card (Visa)', 'Debit Card (Mastercard)',
//       'Credit Card (Mastercard)', 'Credit Card (American Express)', 'Debit Card (Maestro)',
//     ];
//     // इस लाइन को हटा दिया गया है क्योंकि emergencyContact अब लूप के अंदर जनरेट होगा
//     // const emergencyContact = `${[...maleNames, ...femaleNames][Math.floor(Math.random() * 40)]} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]} (${emergencyRelationships[Math.floor(Math.random() * emergencyRelationships.length)]}) - ${countryCode}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

// exports.generateFiles = async (req, res) => {
//   try {
//     // 1. एक कस्टम zipID स्ट्रिंग बनाएँ (जो ZIP फ़ाइल के नाम और ZipRecord के 'zipID' फ़ील्ड के लिए उपयोग होगी)
//     const customZipID = new mongoose.Types.ObjectId().toString();

//     // 2. नया ZipRecord बनाएँ. अब इसमें txtFilesMetadata एरे नहीं होगा
//     await ZipRecord.create({ zipID: customZipID });

//     const zipFolder = path.join(__dirname, '../uploads/zips');
//     const zipFilePath = path.join(zipFolder, `patients_data_${customZipID}.zip`); // ZIP फ़ाइल के नाम में customZipID का उपयोग करें

//     if (!fs.existsSync(zipFolder)) {
//       fs.mkdirSync(zipFolder, { recursive: true });
//     }

//     const output = fs.createWriteStream(zipFilePath);
//     const zip = archiver('zip', { zlib: { level: 9 } });

//     zip.pipe(output);

//     // --- Data Setup --- (यह हिस्सा पहले जैसा ही रहेगा, लेकिन emergencyContact के जनरेशन लॉजिक को हटा दिया गया है)
//     // यहाँ randomInstructions, randomConsentTemplates, medicalScenarios, names, surnames, occupations, locationData, streetNames, houseNames, maritalStatus, allergies, emergencyRelationships, paymentOptions जैसी स्थिरांकों को फिर से परिभाषित करने की आवश्यकता नहीं है
//     // क्योंकि वे पहले से ही फ़ाइल के शीर्ष पर परिभाषित हैं।
//     // मैंने उन्हें यहाँ से हटा दिया है ताकि कोड डुप्लिकेट न हो और साफ रहे।

//     let allPatients = []; // यह Patient कलेक्शन में डाले जाने वाले डेटा के लिए है

//     for (let i = 1; i <= 10; i++) {
//       let fileContent = '';
//       const uniqueTxtFileName = `PATIENT_DATA_${generateUniqueID()}.txt`;
//       const uniqueTxtFileId = generateUniqueID();

//       // 3. हर TXT फ़ाइल के लिए GeneratedFileNames कलेक्शन में एक नया डॉक्यूमेंट बनाएँ
//       await GeneratedFileNames.create({
//           fileName: uniqueTxtFileName,
//           fileId: uniqueTxtFileId,
//           zipID: customZipID // यह इस फ़ाइल को संबंधित ZIP से लिंक करता है
//       });

//       for (let j = 1; j <= 18; j++) {

//         const scenario = medicalScenarios[Math.floor(Math.random() * medicalScenarios.length)];
//         const treatment = scenario.treatments[Math.floor(Math.random() * scenario.treatments.length)];
//         const imagingTest = scenario.imagingTests[Math.floor(Math.random() * scenario.imagingTests.length)];
//         const patientCategory = scenario.possibleCategories[Math.floor(Math.random() * scenario.possibleCategories.length)];
//         const doctorName = `Dr. ${[...maleNames, ...femaleNames][Math.floor(Math.random() * 40)]} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
//         const sex = ['Male', 'Female'][Math.floor(Math.random() * 2)];

//         let patientName;
//         if (sex === 'Male') {
//             const title = maleTitles[Math.floor(Math.random() * maleTitles.length)];
//             const name = maleNames[Math.floor(Math.random() * maleNames.length)];
//             patientName = `${title} ${name} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
//         } else {
//             const title = femaleTitles[Math.floor(Math.random() * femaleTitles.length)];
//             const name = femaleNames[Math.floor(Math.random() * femaleNames.length)];
//             patientName = `${title} ${name} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
//         }

//         const shuffledInstructions = [...randomInstructions].sort(() => 0.5 - Math.random());
//         const instructionsCount = Math.floor(Math.random() * 2) + 2;
//         const selectedInstructions = shuffledInstructions.slice(0, instructionsCount).join(', ');

//         const consentTemplate = randomConsentTemplates[Math.floor(Math.random() * randomConsentTemplates.length)];
//         const finalConsent = consentTemplate.replace('{{doctorName}}', doctorName);

//         const location = locationData[Math.floor(Math.random() * locationData.length)];
//         const city = location.cities[Math.floor(Math.random() * location.cities.length)];
//         const country = location.country;
//         const countryCode = location.countryCode;
//         const patientLanguage = location.languages[Math.floor(Math.random() * location.languages.length)];

//         const contactNumber = `${countryCode}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

//         // *************** यहाँ संशोधित लॉजिक है ***************
//         const maritalStatus = randomMaritalStatus[Math.floor(Math.random() * randomMaritalStatus.length)];

//         let allowedEmergencyRelationships = [...emergencyRelationships]; // सभी संबंधों के साथ शुरू करें

//         // यदि मरीज़ 'Single' है, तो 'Spouse' और 'Partner' को आपातकालीन संबंधों से हटा दें
//         if (maritalStatus === 'Single') {
//             allowedEmergencyRelationships = allowedEmergencyRelationships.filter(rel => rel !== 'Spouse' && rel !== 'Partner');
//         }
//         // अन्य maritalStatus के लिए, सभी संबंध अनुमति प्राप्त हैं।

//         const selectedEmergencyRelationship = allowedEmergencyRelationships[Math.floor(Math.random() * allowedEmergencyRelationships.length)];
//         const emergencyContact = `${[...maleNames, ...femaleNames][Math.floor(Math.random() * 40)]} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]} (${selectedEmergencyRelationship}) - ${countryCode}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
//         // ******************************************************

//         const fullAddress = `${randomHouseNames[Math.floor(Math.random() * randomHouseNames.length)]}, House No. ${Math.floor(1 + Math.random() * 200)}, ${randomStreetNames[Math.floor(Math.random() * randomStreetNames.length)]}, ${city}, ${location.pincodePrefix}${Math.floor(100+Math.random()*900)}, ${country}`;

//         const currentYear = new Date().getFullYear();
//         const maxBirthYear = currentYear - 25;
//         const minBirthYear = currentYear - 80;
//         const birthYear = Math.floor(Math.random() * (maxBirthYear - minBirthYear + 1)) + minBirthYear;
//         const birthMonth = Math.floor(Math.random() * 12);
//         const birthDate = Math.floor(Math.random() * 28) + 1;
//         const dobDate = new Date(birthYear, birthMonth, birthDate);
//         const today = new Date();
//         let age = currentYear - birthYear;
//         if ( today.getMonth() < birthMonth || (today.getMonth() === birthMonth && today.getDate() < birthDate) ) {
//           age -= 1;
//         }

//         const dataForDB = {
//           patientID: await generateUniquePatientID(),
//           visitID: generateUniqueID(),
//           patientName: patientName,
//           dob: dobDate.toISOString().split('T')[0],
//           age: age,
//           sex: sex,
//           contactNumber: contactNumber,
//           maritalStatus: maritalStatus, // अब यह तार्किक रूप से जनरेटेड है
//           occupation: randomOccupations[Math.floor(Math.random() * randomOccupations.length)],
//           nationality: country,
//           language: patientLanguage,
//           address: fullAddress,
//           emergencyContactName: emergencyContact,
//           patientCategory: patientCategory,
//           treatment: treatment,
//           imagingTests: imagingTest,
//           allergies: randomAllergies[Math.floor(Math.random() * randomAllergies.length)],
//           medicineID: generateUniqueID(),
//           insurancePolicyNumber: generateUniqueID(),
//           paymentProcedure: paymentOptions[Math.floor(Math.random() * paymentOptions.length)],
//           paymentTransactionID: generateUniqueID(),
//           hospitalBill: Math.floor(10000 + Math.random() * 90000),
//           patientMedicineBill: Math.floor(1000 + Math.random() * 9000),
//           totalInsurancePayout: null,
//           totalInsurancePayoutWords: null,
//           servicePackageNo: generateUniqueID(),
//           specialistInstructions: selectedInstructions,
//           doctorName: doctorName,
//           consent: finalConsent,
//           txtFileName: uniqueTxtFileName, // Patient मॉडल में भी यह जानकारी स्टोर करें
//           txtFileId: uniqueTxtFileId, // Patient मॉडल में भी यह जानकारी स्टोर करें
//         };

//         allPatients.push(dataForDB);
//         const dataForFile = { ...dataForDB, hospitalBill: `$${dataForDB.hospitalBill}`, patientMedicineBill: `$${dataForDB.patientMedicineBill}` };
//         fileContent += JSON.stringify(dataForFile, null, 2) + '\n\n';
//       }
//       zip.append(fileContent, { name: uniqueTxtFileName });
//     }

//     await Patient.insertMany(allPatients);

//     zip.finalize();

//     output.on('close', async () => {
//       console.log(`✅ ZIP file created successfully: ${zipFilePath}`);
//       // अब हमें ZipRecord को txtFilesMetadata के साथ अपडेट करने की आवश्यकता नहीं है
//       res.status(200).json({ success: true, message: 'ZIP file generated successfully', zipID: customZipID, downloadUrl: `/api/downloadZip/${customZipID}` });
//     });

//     zip.on('error', (err) => {
//       console.error('❌ ZIP file error:', err);
//       if (!res.headersSent) { res.status(500).json({ success: false, error: 'Failed to create ZIP file.' }); }
//     });

//   } catch (error) {
//     console.error('❌ Server Error:', error);
//     if (!res.headersSent) { res.status(500).json({ success: false, error: error.message }); }
//   }
// };






// exports.downloadZip = async (req, res) => {
//   try {
//     const { zipID } = req.params;

//     if (!zipID) {
//       return res.status(400).json({ success: false, message: 'Zip ID is required' });
//     }

//     const zipRecord = await ZipRecord.findOne({ zipID });
//     if (!zipRecord) {
//       return res.status(404).json({ success: false, message: 'Zip file not found in database' });
//     }

//     const filePath = path.join(__dirname, '../uploads/zips', `patients_data_${zipID}.zip`);

//     if (!fs.existsSync(filePath)) {
//       return res.status(404).json({ success: false, message: 'File does not exist on server' });
//     }

//     // Set headers to trigger automatic download
//     res.setHeader('Content-Disposition', `attachment; filename=patients_data_${zipID}.zip`);
//     res.setHeader('Content-Type', 'application/zip');

//     // Create a read stream and pipe it to response
//     const fileStream = fs.createReadStream(filePath);
//     fileStream.pipe(res);

//   } catch (error) {
//     console.error('Download error:', error);
//     if (!res.headersSent) {
//       res.status(500).json({ success: false, error: error.message });
//     }
//   }
// };






// exports.getAllZipRecords = async (req, res) => {
//   try {
//     const zipRecords = await ZipRecord.find().sort({ createdAt: -1 });
//     res.status(200).json({ success: true, zipRecords });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };


// exports.deleteZipData = async (req, res) => {
//   try {
//     const { zipID } = req.params;

//     if (!zipID) {
//       return res.status(400).json({ success: false, message: "zipID is required" });
//     }

//     // Check if ZIP record exists
//     const zipRecord = await ZipRecord.findOne({ zipID });
//     if (!zipRecord) {
//       return res.status(404).json({ success: false, message: "ZIP record not found" });
//     }

//     // Delete associated patients
//     await Patient.deleteMany({ zipID });

//     // Delete ZIP record from database
//     await ZipRecord.findOneAndDelete({ zipID });

//     // Delete ZIP file from storage
//     const zipFolder = path.join(__dirname, '../uploads/zips');
//     const zipFilePath = path.join(zipFolder, `patients_data_${zipID}.zip`);

//     if (fs.existsSync(zipFilePath)) {
//       fs.unlinkSync(zipFilePath);
//       console.log(`✅ ZIP file deleted: ${zipFilePath}`);
//     }

//     res.status(200).json({ success: true, message: "ZIP data and associated records deleted successfully" });
//   } catch (error) {
//     console.error('❌ Error deleting ZIP:', error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };



// update 10/06



const mongoose = require('mongoose');
const archiver = require('archiver');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// सुनिश्चित करें कि ये मॉडल सही रास्तों से इम्पोर्ट हो रहे हैं
const Patient = require('../models/project.model'); // आपका Patient मॉडल
const ZipRecord = require('../models/zip.model'); // आपका ZipRecord मॉडल
const GeneratedFileNames = require('../models/GeneratedFileNames'); // नया GeneratedFileNames मॉडल


// ===========================================================================
// ✅ एन्क्रिप्शन/डिक्रिप्शन सेटिंग्स और फ़ंक्शंस (दोनों बैकएंड और फ्रंटएंड के लिए समान होने चाहिए)
// उत्पादन में इस SECRET_KEY_STRING को सुरक्षित वातावरण चर से लोड किया जाना चाहिए।
const ALGORITHM = 'aes-256-cbc';
const SECRET_KEY_STRING = process.env.ENCRYPTION_SECRET || 'aVerySecretKeyForPatientDataEncryption12345'; // यह कुंजी बैकएंड और फ्रंटएंड दोनों में समान होनी चाहिए

// 32-बाइट कुंजी (256 बिट) SHA256 हैश से
const KEY = crypto.createHash('sha256').update(SECRET_KEY_STRING).digest();
// 16-बाइट IV (128 बिट) SHA256 हैश से (एक नमक जोड़कर ताकि IV कुंजी से अलग हो)
const IV = crypto.createHash('sha256').update(SECRET_KEY_STRING + 'salt').digest().slice(0, 16);

// एन्क्रिप्ट फ़ंक्शन
function encrypt(text) {
    const cipher = crypto.createCipheriv(ALGORITHM, KEY, IV);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted; // हेक्स स्ट्रिंग के रूप में एन्क्रिप्टेड डेटा लौटाता है
}

// डिक्रिप्ट फ़ंक्शन (बैकएंड पर सीधे generateFiles में उपयोग नहीं किया जाता, लेकिन संदर्भ के लिए शामिल)
function decrypt(encryptedText) {
    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, IV);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}
// ===========================================================================


// हर फाइल के लिए अद्वितीय ID बनाने का फंक्शन
function generateUniqueID() {
    const alphanumericChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const specialSymbols = ['@', '#', '$', '%']; // Allowed symbols
    const totalLength = 16;

    const numSymbols = Math.random() < 0.5 ? 2 : 3;
    const numAlphanumeric = totalLength - numSymbols;

    let charPool = [];

    for (let i = 0; i < numAlphanumeric; i++) {
        charPool.push(alphanumericChars.charAt(Math.floor(Math.random() * alphanumericChars.length)));
    }

    for (let i = 0; i < numSymbols; i++) {
        charPool.push(specialSymbols[Math.floor(Math.random() * specialSymbols.length)]);
    }

    for (let i = charPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [charPool[i], charPool[j]] = [charPool[j], charPool[i]];
    }

    return charPool.join('');
}

// ✅ New function: DB से confirm करो कि Patient ID unique है
async function generateUniquePatientID() {
  let newId;
  let exists = true;

  while (exists) {
    newId = generateUniqueID();
    // Patient मॉडल का उपयोग करके जांच करें
    exists = await Patient.exists({ patientID: newId });
  }
  return newId;
}


const randomInstructions = [
        'Follow-up in 2 weeks.',
        'Take medication strictly with meals.',
        'Complete bed rest for 3 days is mandatory.',
        'Avoid heavy lifting for one month.',
        'Drink at least 8 glasses of water daily.',
        'Monitor blood pressure twice a day.',
        'Apply ice pack to the affected area for 15 minutes.',
        'No driving for the next 24 hours.',
        'Report any unusual symptoms immediately.'
    ];

    const randomConsentTemplates = [
        "I, the undersigned, hereby authorize {{doctorName}} and their designated assistants to perform the necessary medical procedures and treatments. I confirm that I have been fully informed about the nature of the treatment, the potential risks, benefits, and alternative options. I have had the opportunity to ask questions, and all my questions have been answered to my satisfaction. I understand that there are no guarantees regarding the outcome of the treatment.",
        "By signing this document, I voluntarily consent to the medical care, tests, and treatments ordered by {{doctorName}}. I acknowledge that the practice of medicine is not an exact science and that no guarantees have been made to me about the results of the treatment. I understand my right to refuse treatment and have chosen to proceed. This consent will remain valid until I revoke it in writing.",
        "I grant full consent to {{doctorName}} and the hospital staff to provide and perform such medical or surgical procedures, including anesthesia, as deemed necessary or advisable for my well-being. I have read and understood this form, and I am aware that I am giving up certain rights by signing it. I consent to the use of my de-identified data for medical research and quality improvement purposes."
    ];

    const medicalScenarios = [
      { specialty: 'Cardiology', treatments: ['Heart Bypass', 'Angioplasty', 'Stent Placement', 'Pacemaker Implantation', 'Cardiac Ablation'], imagingTests: ['ECG', 'Echocardiogram', 'Coronary Angiogram', 'Cardiac MRI', 'Stress Test'], possibleCategories: ['Inpatient', 'Emergency'] },
      { specialty: 'Orthopedics', treatments: ['Knee Replacement', 'Hip Replacement', 'Fracture Repair', 'Arthroscopic Surgery', 'Spinal Fusion'], imagingTests: ['X-Ray', 'MRI Scan', 'CT Scan', 'Bone Density Test', 'Discography'], possibleCategories: ['Inpatient', 'Outpatient'] },
      { specialty: 'Dentistry', treatments: ['Dental Surgery', 'Root Canal Therapy', 'Wisdom Tooth Extraction', 'Dental Implants', 'Gum Grafting'], imagingTests: ['Dental X-Ray', 'CBCT Scan', 'Panoramic Radiograph'], possibleCategories: ['Outpatient'] },
      { specialty: 'Neurology', treatments: ['Brain Tumor Removal', 'Spinal Decompression', 'Epilepsy Management', 'Stroke Care', 'Deep Brain Stimulation'], imagingTests: ['MRI of Brain', 'EEG', 'CT Scan of Head', 'Lumbar Puncture', 'Nerve Conduction Study'], possibleCategories: ['Inpatient', 'Emergency'] },
      { specialty: 'General/Emergency', treatments: ['Appendectomy', 'Gallbladder Removal', 'Wound Debridement', 'IV Fluid Administration', 'Hernia Repair'], imagingTests: ['Ultrasound', 'X-Ray', 'Basic Blood Panel', 'CT Abdomen', 'Laparoscopy'], possibleCategories: ['Emergency', 'Inpatient'] },
    ];
    const maleNames = ['John', 'William', 'James', 'Charles', 'George', 'Joseph', 'Thomas', 'Henry', 'Robert', 'Michael', 'David', 'Richard', 'Daniel', 'Paul', 'Mark', 'Donald', 'Steven', 'Edward', 'Brian', 'Kevin'];
    const femaleNames = ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Nancy', 'Lisa', 'Margaret', 'Betty', 'Sandra', 'Ashley', 'Kimberly', 'Emily', 'Donna', 'Michelle'];
    const maleTitles = ['Mr.'];
    const femaleTitles = ['Mrs.', 'Ms.',];
    const randomSurnames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
    const randomOccupations = ['Software Engineer', 'Nurse', 'Carpenter', 'Designer', 'Pilot', 'Teacher', 'Accountant', 'Chef', 'Police Officer', 'Firefighter', 'Mechanic', 'Electrician', 'Plumber', 'Lawyer', 'Doctor', 'Scientist', 'Writer', 'Artist', 'Musician', 'Athlete'];

    const locationData = [
      { country: 'USA', cities: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'], pincodePrefix: '10', countryCode: '+1', languages: ['English', 'Spanish'] },
      { country: 'UK', cities: ['London', 'Birmingham', 'Glasgow', 'Liverpool', 'Bristol', 'Manchester', 'Sheffield', 'Leeds', 'Edinburgh', 'Leicester'], pincodePrefix: 'SW1A', countryCode: '+44', languages: ['English'] },
      { country: 'Canada', cities: ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton', 'Ottawa', 'Mississauga', 'Winnipeg', 'Hamilton', 'Quebec City'], pincodePrefix: 'M5A', countryCode: '+1', languages: ['English', 'French'] },
      { country: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Cranbourne', 'Canberra', 'Wollongong', 'Geelong'], pincodePrefix: '2', countryCode: '+61', languages: ['English'] }
    ];

    const randomStreetNames = ['Main St', 'Oak Ave', 'Park St', 'Pine St', 'Maple Ave', 'Cedar Ln', 'Elm St', 'Washington St', 'Lake St', 'Hillside Ave', 'Broadway', 'King St', 'Queen St', 'Church Rd', 'High St', 'Victoria Rd', 'Sunset Blvd', 'Abbey Road', 'Baker Street', 'Oxford Street'];
    const randomHouseNames = ['The Willows', 'Oak House', 'Rose Cottage', 'The Hollies', 'Orchard House', 'The Laurels', 'Meadow View', 'The Beeches', 'Sunset Villa', 'Primrose Cottage', 'The Pines', 'Holly House', 'The Gables', 'White House', 'Green Gables', 'Sunnyside', 'Highfield', 'The Old Rectory', 'Fairview',       ];
    const randomMaritalStatus = ['Single', 'Married', 'Divorced', 'Widowed', 'Separated'];
    const randomAllergies = ['No Known Allergy', 'Peanuts', 'Pollen', 'Shellfish', 'Penicillin', 'Dust Mites', 'Latex', 'Soy', 'Gluten'];
    const emergencyRelationships = ['Spouse', 'Parent', 'Sibling', 'Friend', 'Child', 'Partner', 'Guardian'];

    const paymentOptions = [
      'Debit Card (Visa)', 'Credit Card (Visa)', 'Debit Card (Mastercard)',
      'Credit Card (Mastercard)', 'Credit Card (American Express)', 'Debit Card (Maestro)',
    ];

exports.generateFiles = async (req, res) => {
  try {
    const customZipID = new mongoose.Types.ObjectId().toString();
    await ZipRecord.create({ zipID: customZipID });

    const zipFolder = path.join(__dirname, '../uploads/zips');
    const zipFilePath = path.join(zipFolder, `patients_data_${customZipID}.zip`);

    if (!fs.existsSync(zipFolder)) {
      fs.mkdirSync(zipFolder, { recursive: true });
    }

    const output = fs.createWriteStream(zipFilePath);
    const zip = archiver('zip', { zlib: { level: 9 } });

    zip.pipe(output);

    let allPatients = [];

    for (let i = 1; i <= 10; i++) {
      let fileContent = '';
      const uniqueTxtFileName = `PATIENT_DATA_${generateUniqueID()}.txt`;
      const uniqueTxtFileId = generateUniqueID();

      await GeneratedFileNames.create({
          fileName: uniqueTxtFileName,
          fileId: uniqueTxtFileId,
          zipID: customZipID
      });

      for (let j = 1; j <= 18; j++) {
        const scenario = medicalScenarios[Math.floor(Math.random() * medicalScenarios.length)];
        const treatment = scenario.treatments[Math.floor(Math.random() * scenario.treatments.length)];
        const imagingTest = scenario.imagingTests[Math.floor(Math.random() * scenario.imagingTests.length)];
        const patientCategory = scenario.possibleCategories[Math.floor(Math.random() * scenario.possibleCategories.length)];
        const doctorName = `Dr. ${[...maleNames, ...femaleNames][Math.floor(Math.random() * 40)]} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
        const sex = ['Male', 'Female'][Math.floor(Math.random() * 2)];

        let patientName;
        if (sex === 'Male') {
            const title = maleTitles[Math.floor(Math.random() * maleTitles.length)];
            const name = maleNames[Math.floor(Math.random() * maleNames.length)];
            patientName = `${title} ${name} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
        } else {
            const title = femaleTitles[Math.floor(Math.random() * femaleTitles.length)];
            const name = femaleNames[Math.floor(Math.random() * femaleNames.length)];
            patientName = `${title} ${name} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]}`;
        }

        const shuffledInstructions = [...randomInstructions].sort(() => 0.5 - Math.random());
        const instructionsCount = Math.floor(Math.random() * 2) + 2;
        const selectedInstructions = shuffledInstructions.slice(0, instructionsCount).join(', ');

        const consentTemplate = randomConsentTemplates[Math.floor(Math.random() * randomConsentTemplates.length)];
        const finalConsent = consentTemplate.replace('{{doctorName}}', doctorName);

        const location = locationData[Math.floor(Math.random() * locationData.length)];
        const city = location.cities[Math.floor(Math.random() * location.cities.length)];
        const country = location.country;
        const countryCode = location.countryCode;
        const patientLanguage = location.languages[Math.floor(Math.random() * location.languages.length)];

        const contactNumber = `${countryCode}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;
        const maritalStatus = randomMaritalStatus[Math.floor(Math.random() * randomMaritalStatus.length)];

        let allowedEmergencyRelationships = [...emergencyRelationships];

        if (maritalStatus === 'Single') {
            allowedEmergencyRelationships = allowedEmergencyRelationships.filter(rel => rel !== 'Spouse' && rel !== 'Partner');
        }

        const selectedEmergencyRelationship = allowedEmergencyRelationships[Math.floor(Math.random() * allowedEmergencyRelationships.length)];
        const emergencyContact = `${[...maleNames, ...femaleNames][Math.floor(Math.random() * 40)]} ${randomSurnames[Math.floor(Math.random() * randomSurnames.length)]} (${selectedEmergencyRelationship}) - ${countryCode}-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

        const fullAddress = `${randomHouseNames[Math.floor(Math.random() * randomHouseNames.length)]}, House No. ${Math.floor(1 + Math.random() * 200)}, ${randomStreetNames[Math.floor(Math.random() * randomStreetNames.length)]}, ${city}, ${location.pincodePrefix}${Math.floor(100+Math.random()*900)}, ${country}`;

        const currentYear = new Date().getFullYear();
        const maxBirthYear = currentYear - 25;
        const minBirthYear = currentYear - 80;
        const birthYear = Math.floor(Math.random() * (maxBirthYear - minBirthYear + 1)) + minBirthYear;
        const birthMonth = Math.floor(Math.random() * 12);
        const birthDate = Math.floor(Math.random() * 28) + 1;
        const dobDate = new Date(birthYear, birthMonth, birthDate);
        const today = new Date();
        let age = currentYear - birthYear;
        if ( today.getMonth() < birthMonth || (today.getMonth() === birthMonth && today.getDate() < birthDate) ) {
          age -= 1;
        }

        const dataForDB = {
          patientID: await generateUniquePatientID(),
          visitID: generateUniqueID(),
          patientName: patientName,
          dob: dobDate.toISOString().split('T')[0],
          age: age,
          sex: sex,
          contactNumber: contactNumber,
          maritalStatus: maritalStatus,
          occupation: randomOccupations[Math.floor(Math.random() * randomOccupations.length)],
          nationality: country,
          language: patientLanguage,
          address: fullAddress,
          emergencyContactName: emergencyContact,
          patientCategory: patientCategory,
          treatment: treatment,
          imagingTests: imagingTest,
          allergies: randomAllergies[Math.floor(Math.random() * randomAllergies.length)],
          medicineID: generateUniqueID(),
          insurancePolicyNumber: generateUniqueID(),
          paymentProcedure: paymentOptions[Math.floor(Math.random() * paymentOptions.length)],
          paymentTransactionID: generateUniqueID(),
          hospitalBill: Math.floor(10000 + Math.random() * 90000),
          patientMedicineBill: Math.floor(1000 + Math.random() * 9000),
          totalInsurancePayout: null,
          totalInsurancePayoutWords: null,
          servicePackageNo: generateUniqueID(),
          specialistInstructions: selectedInstructions,
          doctorName: doctorName,
          consent: finalConsent,
          txtFileName: uniqueTxtFileName,
          txtFileId: uniqueTxtFileId,
        };

        allPatients.push(dataForDB);
        const dataForFile = { ...dataForDB, hospitalBill: `$${dataForDB.hospitalBill}`, patientMedicineBill: `$${dataForDB.patientMedicineBill}` };
        fileContent += JSON.stringify(dataForFile, null, 2) + '\n\n';
      }
      // ✅ ZIP में जोड़ने से पहले फ़ाइल कंटेंट को एन्क्रिप्ट करें
      const encryptedFileContent = encrypt(fileContent);
      zip.append(encryptedFileContent, { name: uniqueTxtFileName }); // एन्क्रिप्टेड कंटेंट को ZIP में जोड़ा जाता है
    }

    await Patient.insertMany(allPatients);

    zip.finalize();

    output.on('close', async () => {
      console.log(`✅ ZIP file created successfully: ${zipFilePath}`);
      res.status(200).json({ success: true, message: 'ZIP file generated successfully', zipID: customZipID, downloadUrl: `/api/downloadZip/${customZipID}` });
    });

    zip.on('error', (err) => {
      console.error('❌ ZIP file error:', err);
      if (!res.headersSent) { res.status(500).json({ success: false, error: 'Failed to create ZIP file.' }); }
    });

  } catch (error) {
    console.error('❌ Server Error:', error);
    if (!res.headersSent) { res.status(500).json({ success: false, error: error.message }); }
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

