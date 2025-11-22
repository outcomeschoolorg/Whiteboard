import { stepEight } from './stepEight';
import { stepEleven } from './stepEleven';
import { stepFive } from './stepFive';
import { stepFifteen } from './stepFiveteen';
import { stepFour } from './stepFour';
import { stepFourteen } from './stepFourteen';
import { stepNinee } from './stepNinee';
import { stepOne } from './stepOne';
import { stepSeven } from './stepSeven';
import { stepSix } from './stepSix';
import { stepSixteen } from './stepSixteen';
import { stepTen } from './stepTen';
import { stepThirteen } from './stepThirteen';
import { stepThree } from './stepThree';
import { stepTwelve } from './stepTwelve';
import { stepTwo } from './stepTwo';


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
  stepNinee,
  stepTen,
  stepEleven,
  stepTwelve,
  stepThirteen,
  stepFourteen,
  stepFifteen,
  stepSixteen,
  
];