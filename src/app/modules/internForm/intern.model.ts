// models/OnboardingModel.ts
import mongoose, { Document, Schema } from "mongoose";
import { WizardData } from "./interface";

// If WizardData already has "_id", we omit it to avoid conflict with Mongoose's "_id"
export type IOnboarding = Omit<WizardData, "_id"> & Document;

const OnboardingSchema: Schema = new Schema(
  {
    generalInfo: {
      firstName: String,
      middleName: String,
      lastName: String,
      ssn: String,
      dateOfBirth: String,
      applicationDate: String,
      email: String,
      telephoneNumber: String,
      address: String,
      emergencyContact: {
        name: String,
        relationship: String,
        phone: String,
      },
      desiredEmploymentType: String,
      desiredSalary: Number,
      hourlyRate: Number,
      startDate: String,
      previouslyApplied: Boolean,
      previousApplicationDate: String,
      previouslyEmployed: Boolean,
      previousSeparationReason: String,
      education: {
        schoolName: String,
        major: String,
        graduationStatus: String,
        yearsCompleted: Number,
        honorsReceived: Boolean,
      },
      specialSkills: String,
      signature: [Schema.Types.Mixed],
    },
    directDepositInfo: {
      bankName: String,
      accountType: String,
      depositAmount: Number,
      depositPercentage: Number,
      routingNumber: String,
      accountNumber: String,
      secondaryAccount: {
        bankName: String,
        depositPercentage: Number,
        routingNumber: String,
        accountNumber: String,
      },
      authorizationForm: [Schema.Types.Mixed],
      signature: String,
      signatureDate: String,
    },
    i9Info: {
      lastName: String,
      firstName: String,
      middleName: String,
      otherNames: String,
      address: String,
      dateOfBirth: String,
      ssn: String,
      email: String,
      phone: String,
      status: String,
      uscisNumber: String,
      admissionNumber: String,
      foreignPassportNumber: String,
      signature: [Schema.Types.Mixed],
      signatureDate: String,
    },
    w4Info: {
      firstName: String,
      middleName: String,
      lastName: String,
      ssn: String,
      address: String,
      filingStatus: String,
      acceptedTerms: Boolean,
      childDependents: Number,
      childTaxCreditAmount: Number,
      otherDependents: Number,
      otherDependentTaxCreditAmount: Number,
      totalTaxCreditAmount: Number,
      optionalDeductions: {
        deduction1: Number,
        deduction2: Number,
        deduction3: Number,
      },
      signature: [Schema.Types.Mixed],
      signatureDate: String,
    },
    documentInfo: {
      citizenshipStatus: String,
      idDocuments: [Schema.Types.Mixed],
      sscCard: [Schema.Types.Mixed],
      residentCard: [Schema.Types.Mixed],
      workAuthDocument: [Schema.Types.Mixed],
    },
  },
  {
    timestamps: true,
  }
);

// ✅ Correctly typed model
const OnboardingModel =
  mongoose.models.Onboarding ||
  mongoose.model<IOnboarding>('Onboarding', OnboardingSchema);

export default OnboardingModel;
