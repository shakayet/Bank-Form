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

// Sub-interfaces for better organization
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
  startDate?: string;
  previouslyApplied?: boolean;
  previousApplicationDate?: string;
  previouslyEmployed?: boolean;
  previousSeparationReason?: string;
  education?: {
    schoolName?: string;
    major?: string;
    graduationStatus?: string;
    yearsCompleted?: number;
    honorsReceived?: boolean;
  };
  specialSkills?: string;
  signature?: File[];
}

export type DirectDepositInfo = {
  bankName?: string;
  accountType?: BankAccountType;
  depositAmount?: number;
  depositPercentage?: number;
  routingNumber?: string; // Renamed for clarity (transitOrABA)
  accountNumber?: string;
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
  childDependents?: number;
  childTaxCreditAmount?: number;
  otherDependents?: number;
  otherDependentTaxCreditAmount?: number;
  totalTaxCreditAmount?: number;
  optionalDeductions?: {
    deduction1?: number;
    deduction2?: number;
    deduction3?: number;
  };
  signature?: File[];
  signatureDate?: string;
}

export type DocumentInfo = {
  citizenshipStatus?: Citizenship;
  idDocuments?: File[];
  sscCard?: File[];
  residentCard?: File[];
  workAuthDocument?: File[];
}

// Main interface for all employee onboarding data
export type WizardData = {
  generalInfo?: GeneralInfo;
  directDepositInfo?: DirectDepositInfo;
  i9Info?: I9Info;
  w4Info?: W4Info;
  documentInfo?: DocumentInfo;
};
