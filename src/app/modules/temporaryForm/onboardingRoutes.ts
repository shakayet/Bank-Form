// routes/onboardingRoutes.ts
import express from 'express';
import { OnboardingController } from './onboardingController';

const router = express.Router();
const onboardingController = new OnboardingController();

// POST route to create a new onboarding record
router.post('/', onboardingController.createOnboarding.bind(onboardingController));

// GET route to fetch all onboarding records
router.get('/', onboardingController.getAllOnboarding.bind(onboardingController));

// GET route to fetch a single onboarding record by ID
router.get('/:id', onboardingController.getOnboardingById.bind(onboardingController));

// PATCH route to update an onboarding record
router.patch('/:id', onboardingController.updateOnboarding.bind(onboardingController));

// DELETE route to delete an onboarding record
router.delete('/:id', onboardingController.deleteOnboarding.bind(onboardingController));

export const temporyForm = router;