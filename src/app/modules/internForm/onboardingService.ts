// services/onboardingService.ts
import OnboardingModel, { IOnboarding } from './intern.model';
import { WizardDataInput } from './onboardingValidation';

export class OnboardingService {
  // Create a new onboarding record
  async createOnboarding(data: WizardDataInput): Promise<IOnboarding> {
    const onboarding = new OnboardingModel(data);
    return await onboarding.save();
  }

  // Get all onboarding records
  async getAllOnboarding(): Promise<IOnboarding[]> {
    return await OnboardingModel.find().exec();
  }

  // Get a single onboarding record by ID
  async getOnboardingById(id: string): Promise<IOnboarding | null> {
    return await OnboardingModel.findById(id).exec();
  }

  // Update an onboarding record using PATCH method
  async updateOnboarding(id: string, data: Partial<WizardDataInput>): Promise<IOnboarding | null> {
    return await OnboardingModel.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true }
    ).exec();
  }

  // Delete an onboarding record
  async deleteOnboarding(id: string): Promise<IOnboarding | null> {
    return await OnboardingModel.findByIdAndDelete(id).exec();
  }
}