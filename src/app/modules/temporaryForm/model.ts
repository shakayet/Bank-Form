// models/OnboardingModel.ts
import mongoose, { Document, Schema } from "mongoose";
import { WizardData } from "./interface";

// ✅ Clean type without `_id` conflict
export type IOnboarding = WizardData & Document;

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
      positionAppliedFor: String,
      department: String,
      willingToWorkOvertime: Boolean,
      canStartDate: String,
      previouslyApplied: Boolean,
      previousApplicationDate: String,
      previouslyEmployed: Boolean,
      previousSeparationReason: String,
      education: {
        highschool: {
          schoolName: String,
          major: String,
          graduationStatus: String,
          yearsCompleted: Number,
          honorsReceived: Boolean,
        },
        college: {
          schoolName: String,
          major: String,
          graduationStatus: String,
          yearsCompleted: Number,
          honorsReceived: Boolean,
        },
        graduateOrProfessional: {
          schoolName: String,
          major: String,
          graduationStatus: String,
          yearsCompleted: Number,
          honorsReceived: Boolean,
        },
        tradeOrCorrespondence: {
          schoolName: String,
          major: String,
          graduationStatus: String,
          yearsCompleted: Number,
          honorsReceived: Boolean,
        },
      },
      specialSkills: String,
      signature: [Schema.Types.Mixed],
    },
    directDepositInfo: {
      name: String,
      ssn: String,
      state: String,
      accountType: String,
      primaryAccount: {
        bankName: String,
        depositAmount: Number,
        depositPercentage: Number,
        routingNumber: String,
        accountNumber: String,
      },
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
      underAgeChildren: Number,
      underAgeChildrenAmount: Number,
      otherDependents: Number,
      otherDependentsAmount: Number,
      totalAmount: Number,
      optionalAmounts: {
        amount1: Number,
        amount2: Number,
        amount3: Number,
      },
      signature: [Schema.Types.Mixed],
      signatureDate: String,
    },
    documentInfo: {
      citizenshipStatus: String,
      idDocs: [Schema.Types.Mixed],
      sscCard: [Schema.Types.Mixed],
      residentCard: [Schema.Types.Mixed],
      workAuthDoc: [Schema.Types.Mixed],
    },
    employmentHistory: {
      employers: [
        {
          name: String,
          address: String,
          phone: String,
          dateEmployedFrom: String,
          dateEmployedTo: String,
          jobTitle: String,
          duties: String,
          supervisorsName: String,
          mayWeContact: Boolean,
          startingWages: Number,
          finalWages: Number,
          reasonForLeaving: String,
          terminatedReason: String,
          everDisciplinedForWhat: String,
          noticePeriodGiven: Number,
        },
      ],
      pastEmploymentDetails: {
        askedToResign: {
          status: Boolean,
          howManyTimes: Number,
          explanation: String,
        },
        terminated: {
          status: Boolean,
          howManyTimes: Number,
          explanation: String,
        },
        choiceToResign: {
          status: Boolean,
          howManyTimes: Number,
          explanation: String,
        },
      },
    },
    references: [
      {
        name: String,
        position: String,
        company: String,
        phone: String,
        occupation: String,
        bestTimeToCall: String,
        relationship: String,
        yearsKnown: Number,
      },
    ],
    drivingInfo: {
      hasDriversLicense: Boolean,
      licenseNumber: String,
      licenseState: String,
      licenseExpirationDate: String,
      noLicenseReason: String,
      wasLicenseSuspendedOrRevoked: Boolean,
      suspensionExplanation: String,
      hasAutoInsurance: Boolean,
      noInsuranceExplanation: String,
      deniedAutoInsurance: Boolean,
      denialExplanation: String,
    },
    drivingOffenses: [
      {
        offense: String,
        date: String,
        location: String,
        comments: String,
      },
    ],
    certifications: {
      applicantCertification: {
        agreedToTerms: Boolean,
        signatureDate: String,
        applicantSignature: [Schema.Types.Mixed],
      },
      substanceAbusePolicy: [Schema.Types.Mixed],
      accidentAndInjuriesProcedures: {
        signature: [Schema.Types.Mixed],
        signatureDate: String,
      },
      timesheetSubmittalPolicy: {
        agreedToTerms: Boolean,
        name: String,
        signature: [Schema.Types.Mixed],
        signatureDate: String,
      },
    },
  },
  {
    timestamps: true,
  }
);

const OnboardingModel =
  mongoose.models.Onboarding ||
  mongoose.model<IOnboarding>('Onboarding', OnboardingSchema);

export default OnboardingModel;

