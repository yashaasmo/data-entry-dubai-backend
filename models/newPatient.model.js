const mongoose = require('mongoose');

const newPatientSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        // default: null
    },
    main_id:{ type: String, required: true },
    patientID: { type: String },
    visitID: { type: String, required: true },
    patientName: { type: String, required: true },
    dob: { type: String, required: true },
    age: { type: Number, required: true },
    sex: { type: String, required: true },
    contactNumber: { type: String, required: true },
    maritalStatus: { type: String, required: true },
    occupation: { type: String, required: true },
    nationality: { type: String, required: true },
    language: { type: String, required: true },
    address: { type: String, required: true },
    emergencyContactName: { type: String, required: true },
    patientCategory: { type: String, required: true },
    treatment: { type: String, required: true },
    imagingTests: { type: String, required: true },
    allergies: { type: String, required: true },
    medicineID: { type: String, required: true },
    insurancePolicyNumber: { type: String, required: true },
    paymentProcedure: { type: String, required: true },
    paymentTransactionID: { type: String, required: true },

    hospitalBill: { type: Number, default: null }, // Empty field
    patientMedicineBill: { type: Number, default: null }, // Empty field
    totalInsurancePayout: { type: Number, default: null }, // Empty field
    totalInsurancePayoutWords: { type: String, default: null }, // Empty field

    consent: { type: String, required: false },
    servicePackageNo: { type: String, required: true },
    specialistInstructions: { type: String, required: true },
    doctorName: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('NewPatient', newPatientSchema);
