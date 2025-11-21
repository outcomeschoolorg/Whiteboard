// src/pages/onboarding/steps/index.ts
import { stepEight } from './stepEight';
import { stepEleven } from './stepEleven';
import { stepFive } from './stepFive';
import { stepFifteen } from './stepFiveteen';
import { stepFour } from './stepFour';
import { stepFourteen } from './stepFourteen';
import { stepNine } from './stepNin';
import { stepOne } from './stepOne';
import { stepSeven } from './stepSeven';
import { stepSix } from './stepSix';
import { stepSixteen } from './stepSixteen';
import { stepTen } from './stepTen';
import { stepThirteen } from './stepThirteen';
import { stepThree } from './stepThree';
import { stepTwelve } from './stepTwelve';
import { stepTwo } from './stepTwo';
// import { vision } from './vision';
// import { students } from './students';
// import { expectations } from './expectations';
// import { community } from './community';
// import { courseSheet } from './course-sheet';
// import { slack } from './slack';
// import { zoom } from './zoom';
// import { attendance } from './attendance';
// import { classroom } from './classroom';
// import { engagement } from './engagement';
// import { selfOnboarding } from './self-onboarding';
// import { aiUsage } from './ai-usage';
// import { instructorHub } from './instructor-hub';
// import { courses } from './courses';
// import { help } from './help';

export type Step = {
  id: string;
  type: 'step' | 'courses' | 'help';
  title: string;
  component: React.FC;
};

export const steps: Step[] = [
  stepOne,
  stepTwo,
  stepThree,
  stepFour,
  stepFive,
  stepSix,
  stepSeven,
  stepEight,
  stepNine,
  stepTen,
  stepEleven,
  stepTwelve,
  stepThirteen,
  stepFourteen,
  stepFifteen,
  stepSixteen,
  
//   students,
//   expectations,
//   community,
//   courseSheet,
//   slack,
//   zoom,
//   attendance,
//   classroom,
//   engagement,
//   selfOnboarding,
//   aiUsage,
//   instructorHub,
//   courses,
//   help,
];