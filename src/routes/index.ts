import express from 'express';
import { AuthRoutes } from '../app/modules/auth/auth.route';
import { UserRoutes } from '../app/modules/user/user.route';
import { internForm } from '../app/modules/internForm/onboardingRoutes';
import { temporyForm } from '../app/modules/temporaryForm/onboardingRoutes';
const router = express.Router();

const apiRoutes = [
  {
    path: '/user',
    route: UserRoutes,
  },
  {
    path: '/auth',
    route: AuthRoutes,
  },
  {
    path: '/internForm',
    route: internForm,
  },
  {
    path: '/temporaryForm',
    route: temporyForm,
  }
];

apiRoutes.forEach(route => router.use(route.path, route.route));

export default router;
