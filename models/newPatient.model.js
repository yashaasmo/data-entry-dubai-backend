// const mongoose = require('mongoose');

// const newPatientSchema = new mongoose.Schema({
//     User_ID: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User"
//     },
//     Main_ID: { type: String },
//     Patient_ID: { type: String },
//     Visit_ID: { type: String },
//     Patient_Name: { type: String },
//     DOB: { type: String },
//     Age: { type: String },
//     Sex: { type: String },
//     Contact_Number: { type: String },
//     Marital_Status: { type: String },
//     Occupation: { type: String },
//     Nationality: { type: String },
//     Language: { type: String },
//     Address: { type: String },
//     Emergency_Contact_Name: { type: String },
//     Patient_Category: { type: String },
//     Treatment: { type: String },
//     Imaging_Tests: { type: String },
//     Allergies: { type: String },
//     Medicine_ID: { type: String },
//     Insurance_Policy_Number: { type: String },
//     Payment_Procedure: { type: String },
//     Payment_Transaction_ID: { type: String },

//     Hospital_Bill: { type: Number, default: null },
//     Patient_Medicine_Bill: { type: Number, default: null },
//     Total_Insurance_Payout: { type: Number, default: null },
//     Total_Insurance_Payout_Words: { type: String, default: null },

//     Consent: { type: String, required: false },
//     Service_Package_No: { type: String },
//     Specialist_Instructions: { type: String },
//     Doctor_Name: { type: String }

    
// }, { 
//     timestamps: true,
//     toJSON: { virtuals: true },
//     toObject: { virtuals: true }
// });

// // If you need to maintain backward compatibility with camelCase in your application logic
// newPatientSchema.virtual('patientID').get(function() {
//     return this.Patient_ID;
// }).set(function(value) {
//     this.Patient_ID = value;
// });

// // Add similar virtuals for other fields if needed...

// module.exports = mongoose.model('NewPatient', newPatientSchema);

const mongoose = require('mongoose');

const newPatientSchema = new mongoose.Schema({
  User_ID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  Main_ID: { type: String },
  Patient_ID: { type: String },
  Visit_ID: { type: String },
  Patient_Name: { type: String },
  DOB: { type: String },
  Age: { type: String },
  Sex: { type: String },
  Contact_Number: { type: String },
  Marital_Status: { type: String },
  Occupation: { type: String },
  Nationality: { type: String },
  Language: { type: String },
  Address: { type: String },
  Emergency_Contact_Name: { type: String },
  Patient_Category: { type: String },
  Treatment: { type: String },
  Imaging_Tests: { type: String },
  Allergies: { type: String },
  Medicine_ID: { type: String },
  Insurance_Policy_Number: { type: String },
  Payment_Procedure: { type: String },
  Payment_Transaction_ID: { type: String },

  Hospital_Bill: { type: Number, default: null },
  Patient_Medicine_Bill: { type: Number, default: null },
  Total_Insurance_Payout: { type: Number, default: null },
  Total_Insurance_Payout_Words: { type: String, default: null },

  Consent: { type: String, required: false },
  Service_Package_No: { type: String },
  Specialist_Instructions: { type: String },
  Doctor_Name: { type: String },

  // 👇 New fields added
  Original_Patient_Data: {
    type: mongoose.Schema.Types.Mixed,
    default: null
  },
  Analysis_Results: {
    type: mongoose.Schema.Types.Mixed,
    default: {
      errors: {},
      errorCount: 0,
      mismatchCount: 0,
      whitespaceCount: 0,
      blankCount: 0,
      completed: false
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('NewPatient', newPatientSchema);
