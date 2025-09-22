// controllers/onboardingController.ts
import { Request, Response } from 'express';
import { OnboardingService } from './onboardingService';
import { WizardDataSchema, WizardDataInput } from './onboardingValidation';

const onboardingService = new OnboardingService();

export class OnboardingController {
  // Create a new onboarding record
  async createOnboarding(req: Request, res: Response) {
    try {
      const validatedData: WizardDataInput = WizardDataSchema.parse(req.body);
      const onboarding = await onboardingService.createOnboarding(validatedData);
      res.status(201).json(onboarding);
    } catch (error) {
      res.status(400).json({ error: "Onboarding error" });
    }
  }

  // Get all onboarding records
  async getAllOnboarding(req: Request, res: Response) {
    try {
      const onboardingRecords = await onboardingService.getAllOnboarding();
      res.status(200).json(onboardingRecords);
    } catch (error) {
      res.status(500).json({ error: "Onboarding error" });
    }
  }

  // Get a single onboarding record by ID
  async getOnboardingById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const onboarding = await onboardingService.getOnboardingById(id);
      
      if (!onboarding) {
        return res.status(404).json({ error: 'Onboarding record not found' });
      }
      
      res.status(200).json(onboarding);
    } catch (error) {
      res.status(500).json({ error: "Onboarding error" });
    }
  }

  // Update an onboarding record using PATCH
  async updateOnboarding(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const validatedData: Partial<WizardDataInput> = WizardDataSchema.partial().parse(req.body);
      
      const updatedOnboarding = await onboardingService.updateOnboarding(id, validatedData);
      
      if (!updatedOnboarding) {
        return res.status(404).json({ error: 'Onboarding record not found' });
      }
      
      res.status(200).json(updatedOnboarding);
    } catch (error) {
      res.status(400).json({ error: "Onboarding error" });
    }
  }

  // Delete an onboarding record
  async deleteOnboarding(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deletedOnboarding = await onboardingService.deleteOnboarding(id);
      
      if (!deletedOnboarding) {
        return res.status(404).json({ error: 'Onboarding record not found' });
      }
      
      res.status(200).json({ message: 'Onboarding record deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: "Onboarding error" });
    }
  }
}