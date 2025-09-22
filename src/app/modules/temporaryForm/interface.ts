/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
// interface.ts

import { ObjectId } from 'mongodb';

// Enums for various status and types
export enum Citizenship {
  Citizen = 'citizen',
  Resident = 'resident',
  WorkAuthorization = 'workauth',
}

export enum W4Status {
  Single = 'single',
  Married = 'married',
  MarriedHigher = 'marriedHigher',
}

export enum I9Status {
  Citizen = 'citizen',
  NonCitizen = 'noncitizen',
  Permanent = 'permanent',
  Authorized = 'authorized',
}

export enum BankAccountType {
  Checking = 'checking',
  Savings = 'savings',
}

// --------------------- Sub-interfaces for data organization ---------------------

export type EducationInfo = {
  schoolName: string;
  major: string;
  graduationStatus: string;
  yearsCompleted: number;
  honorsReceived: boolean;
}

export type GeneralInfo = {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  ssn?: string;
  dateOfBirth?: string;
  applicationDate?: string;
  email?: string;
  telephoneNumber?: string;
  address?: string;
  emergencyContact?: {
    name?: string;
    relationship?: string;
    phone?: string;
  };
  desiredEmploymentType?: string;
  desiredSalary?: number;
  hourlyRate?: number;
  positionAppliedFor?: string;
  department?: string;
  willingToWorkOvertime?: boolean;
  canStartDate?: string;
  previouslyApplied?: boolean;
  previousApplicationDate?: string;
  previouslyEmployed?: boolean;
  previousSeparationReason?: string;
  education?: {
    highschool?: EducationInfo;
    college?: EducationInfo;
    graduateOrProfessional?: EducationInfo;
    tradeOrCorrespondence?: EducationInfo;
  };
  specialSkills?: string;
  signature?: File[];
}

export type DirectDepositInfo = {
  name?: string;
  ssn?: string;
  state?: string;
  accountType?: BankAccountType;
  primaryAccount?: {
    bankName?: string;
    depositAmount?: number;
    depositPercentage?: number;
    routingNumber?: string;
    accountNumber?: string;
  };
  secondaryAccount?: {
    bankName?: string;
    depositPercentage?: number;
    routingNumber?: string;
    accountNumber?: string;
  };
  authorizationForm?: File[];
  signature?: string;
  signatureDate?: string;
}

export type I9Info = {
  lastName?: string;
  firstName?: string;
  middleName?: string;
  otherNames?: string;
  address?: string;
  dateOfBirth?: string;
  ssn?: string;
  email?: string;
  phone?: string;
  status?: I9Status;
  uscisNumber?: string;
  admissionNumber?: string;
  foreignPassportNumber?: string;
  signature?: File[];
  signatureDate?: string;
}

export type W4Info = {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  ssn?: string;
  address?: string;
  filingStatus?: W4Status;
  acceptedTerms?: boolean;
  underAgeChildren?: number;
  underAgeChildrenAmount?: number;
  otherDependents?: number;
  otherDependentsAmount?: number;
  totalAmount?: number;
  optionalAmounts?: {
    amount1?: number;
    amount2?: number;
    amount3?: number;
  };
  signature?: File[];
  signatureDate?: string;
}

export type DocumentInfo = {
  citizenshipStatus?: Citizenship;
  idDocs?: File[];
  sscCard?: File[];
  residentCard?: File[];
  workAuthDoc?: File[];
}

export type Employer = {
  name?: string;
  address?: string;
  phone?: string;
  dateEmployedFrom?: string;
  dateEmployedTo?: string;
  jobTitle?: string;
  duties?: string;
  supervisorsName?: string;
  mayWeContact?: boolean;
  startingWages?: number;
  finalWages?: number;
  reasonForLeaving?: string;
  terminatedReason?: string;
  everDisciplinedForWhat?: string;
  noticePeriodGiven?: number;
}

export type PastEmployment = {
  askedToResign?: {
    status?: boolean;
    howManyTimes?: number;
    explanation?: string;
  };
  terminated?: {
    status?: boolean;
    howManyTimes?: number;
    explanation?: string;
  };
  choiceToResign?: {
    status?: boolean;
    howManyTimes?: number;
    explanation?: string;
  };
}

export type Reference = {
  name?: string;
  position?: string;
  company?: string;
  phone?: string;
  occupation?: string;
  bestTimeToCall?: string;
  relationship?: string;
  yearsKnown?: number;
}

export type DrivingInfo = {
  hasDriversLicense?: boolean;
  licenseNumber?: string;
  licenseState?: string;
  licenseExpirationDate?: string;
  noLicenseReason?: string;
  wasLicenseSuspendedOrRevoked?: boolean;
  suspensionExplanation?: string;
  hasAutoInsurance?: boolean;
  noInsuranceExplanation?: string;
  deniedAutoInsurance?: boolean;
  denialExplanation?: string;
}

export type DrivingOffense = {
  offense?: string;
  date?: string;
  location?: string;
  comments?: string;
}

export type Certification = {
  agreedToTerms?: boolean;
  signatureDate?: string;
  applicantSignature?: File[];
}

// --------------------- Main WizardData type ---------------------

export type WizardData = {
  generalInfo?: GeneralInfo;
  directDepositInfo?: DirectDepositInfo;
  i9Info?: I9Info;
  w4Info?: W4Info;
  documentInfo?: DocumentInfo;
  employmentHistory?: {
    employers?: Employer[];
    pastEmploymentDetails?: PastEmployment;
  };
  references?: Reference[];
  drivingInfo?: DrivingInfo;
  drivingOffenses?: DrivingOffense[];
  certifications?: {
    applicantCertification?: Certification;
    substanceAbusePolicy?: File[];
    accidentAndInjuriesProcedures?: {
      signature?: File[];
      signatureDate?: string;
    };
    timesheetSubmittalPolicy?: {
      agreedToTerms?: boolean;
      name?: string;
      signature?: File[];
      signatureDate?: string;
    };
  };
};
