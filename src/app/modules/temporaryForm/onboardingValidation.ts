/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
// validation/onboardingValidation.ts
import { z } from 'zod';
import { 
  Citizenship, 
  W4Status, 
  I9Status, 
  BankAccountType,
  EducationInfo,
  GeneralInfo,
  DirectDepositInfo,
  I9Info,
  W4Info,
  DocumentInfo,
  Employer,
  PastEmployment,
  Reference,
  DrivingInfo,
  DrivingOffense,
  Certification
} from './interface';

// EducationInfo Schema
const EducationInfoSchema = z.object({
  schoolName: z.string().optional(),
  major: z.string().optional(),
  graduationStatus: z.string().optional(),
  yearsCompleted: z.number().optional(),
  honorsReceived: z.boolean().optional(),
});

// GeneralInfo Schema
const GeneralInfoSchema = z.object({
  firstName: z.string().optional(),
  middleName: z.string().optional(),
  lastName: z.string().optional(),
  ssn: z.string().optional(),
  dateOfBirth: z.string().optional(),
  applicationDate: z.string().optional(),
  email: z.string().email().optional(),
  telephoneNumber: z.string().optional(),
  address: z.string().optional(),
  emergencyContact: z.object({
    name: z.string().optional(),
    relationship: z.string().optional(),
    phone: z.string().optional(),
  }).optional(),
  desiredEmploymentType: z.string().optional(),
  desiredSalary: z.number().optional(),
  hourlyRate: z.number().optional(),
  positionAppliedFor: z.string().optional(),
  department: z.string().optional(),
  willingToWorkOvertime: z.boolean().optional(),
  canStartDate: z.string().optional(),
  previouslyApplied: z.boolean().optional(),
  previousApplicationDate: z.string().optional(),
  previouslyEmployed: z.boolean().optional(),
  previousSeparationReason: z.string().optional(),
  education: z.object({
    highschool: EducationInfoSchema.optional(),
    college: EducationInfoSchema.optional(),
    graduateOrProfessional: EducationInfoSchema.optional(),
    tradeOrCorrespondence: EducationInfoSchema.optional(),
  }).optional(),
  specialSkills: z.string().optional(),
  signature: z.array(z.any()).optional(), // File handling might need additional validation
});

// DirectDepositInfo Schema
const DirectDepositInfoSchema = z.object({
  name: z.string().optional(),
  ssn: z.string().optional(),
  state: z.string().optional(),
  accountType: z.nativeEnum(BankAccountType).optional(),
  primaryAccount: z.object({
    bankName: z.string().optional(),
    depositAmount: z.number().optional(),
    depositPercentage: z.number().optional(),
    routingNumber: z.string().optional(),
    accountNumber: z.string().optional(),
  }).optional(),
  secondaryAccount: z.object({
    bankName: z.string().optional(),
    depositPercentage: z.number().optional(),
    routingNumber: z.string().optional(),
    accountNumber: z.string().optional(),
  }).optional(),
  authorizationForm: z.array(z.any()).optional(),
  signature: z.string().optional(),
  signatureDate: z.string().optional(),
});

// I9Info Schema
const I9InfoSchema = z.object({
  lastName: z.string().optional(),
  firstName: z.string().optional(),
  middleName: z.string().optional(),
  otherNames: z.string().optional(),
  address: z.string().optional(),
  dateOfBirth: z.string().optional(),
  ssn: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  status: z.nativeEnum(I9Status).optional(),
  uscisNumber: z.string().optional(),
  admissionNumber: z.string().optional(),
  foreignPassportNumber: z.string().optional(),
  signature: z.array(z.any()).optional(),
  signatureDate: z.string().optional(),
});

// W4Info Schema
const W4InfoSchema = z.object({
  firstName: z.string().optional(),
  middleName: z.string().optional(),
  lastName: z.string().optional(),
  ssn: z.string().optional(),
  address: z.string().optional(),
  filingStatus: z.nativeEnum(W4Status).optional(),
  acceptedTerms: z.boolean().optional(),
  underAgeChildren: z.number().optional(),
  underAgeChildrenAmount: z.number().optional(),
  otherDependents: z.number().optional(),
  otherDependentsAmount: z.number().optional(),
  totalAmount: z.number().optional(),
  optionalAmounts: z.object({
    amount1: z.number().optional(),
    amount2: z.number().optional(),
    amount3: z.number().optional(),
  }).optional(),
  signature: z.array(z.any()).optional(),
  signatureDate: z.string().optional(),
});

// DocumentInfo Schema
const DocumentInfoSchema = z.object({
  citizenshipStatus: z.nativeEnum(Citizenship).optional(),
  idDocs: z.array(z.any()).optional(),
  sscCard: z.array(z.any()).optional(),
  residentCard: z.array(z.any()).optional(),
  workAuthDoc: z.array(z.any()).optional(),
});

// Employer Schema
const EmployerSchema = z.object({
  name: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  dateEmployedFrom: z.string().optional(),
  dateEmployedTo: z.string().optional(),
  jobTitle: z.string().optional(),
  duties: z.string().optional(),
  supervisorsName: z.string().optional(),
  mayWeContact: z.boolean().optional(),
  startingWages: z.number().optional(),
  finalWages: z.number().optional(),
  reasonForLeaving: z.string().optional(),
  terminatedReason: z.string().optional(),
  everDisciplinedForWhat: z.string().optional(),
  noticePeriodGiven: z.number().optional(),
});

// PastEmployment Schema
const PastEmploymentSchema = z.object({
  askedToResign: z.object({
    status: z.boolean().optional(),
    howManyTimes: z.number().optional(),
    explanation: z.string().optional(),
  }).optional(),
  terminated: z.object({
    status: z.boolean().optional(),
    howManyTimes: z.number().optional(),
    explanation: z.string().optional(),
  }).optional(),
  choiceToResign: z.object({
    status: z.boolean().optional(),
    howManyTimes: z.number().optional(),
    explanation: z.string().optional(),
  }).optional(),
});

// Reference Schema
const ReferenceSchema = z.object({
  name: z.string().optional(),
  position: z.string().optional(),
  company: z.string().optional(),
  phone: z.string().optional(),
  occupation: z.string().optional(),
  bestTimeToCall: z.string().optional(),
  relationship: z.string().optional(),
  yearsKnown: z.number().optional(),
});

// DrivingInfo Schema
const DrivingInfoSchema = z.object({
  hasDriversLicense: z.boolean().optional(),
  licenseNumber: z.string().optional(),
  licenseState: z.string().optional(),
  licenseExpirationDate: z.string().optional(),
  noLicenseReason: z.string().optional(),
  wasLicenseSuspendedOrRevoked: z.boolean().optional(),
  suspensionExplanation: z.string().optional(),
  hasAutoInsurance: z.boolean().optional(),
  noInsuranceExplanation: z.string().optional(),
  deniedAutoInsurance: z.boolean().optional(),
  denialExplanation: z.string().optional(),
});

// DrivingOffense Schema
const DrivingOffenseSchema = z.object({
  offense: z.string().optional(),
  date: z.string().optional(),
  location: z.string().optional(),
  comments: z.string().optional(),
});

// Certification Schema
const CertificationSchema = z.object({
  agreedToTerms: z.boolean().optional(),
  signatureDate: z.string().optional(),
  applicantSignature: z.array(z.any()).optional(),
});

// Main WizardData Schema
export const WizardDataSchema = z.object({
  generalInfo: GeneralInfoSchema.optional(),
  directDepositInfo: DirectDepositInfoSchema.optional(),
  i9Info: I9InfoSchema.optional(),
  w4Info: W4InfoSchema.optional(),
  documentInfo: DocumentInfoSchema.optional(),
  employmentHistory: z.object({
    employers: z.array(EmployerSchema).optional(),
    pastEmploymentDetails: PastEmploymentSchema.optional(),
  }).optional(),
  references: z.array(ReferenceSchema).optional(),
  drivingInfo: DrivingInfoSchema.optional(),
  drivingOffenses: z.array(DrivingOffenseSchema).optional(),
  certifications: z.object({
    applicantCertification: CertificationSchema.optional(),
    substanceAbusePolicy: z.array(z.any()).optional(),
    accidentAndInjuriesProcedures: z.object({
      signature: z.array(z.any()).optional(),
      signatureDate: z.string().optional(),
    }).optional(),
    timesheetSubmittalPolicy: z.object({
      agreedToTerms: z.boolean().optional(),
      name: z.string().optional(),
      signature: z.array(z.any()).optional(),
      signatureDate: z.string().optional(),
    }).optional(),
  }).optional(),
});

export type WizardDataInput = z.infer<typeof WizardDataSchema>;