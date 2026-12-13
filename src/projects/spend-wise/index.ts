import { defineProject } from '../../lib/factories';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import post05 from './post05';
import post06 from './post06';
import post07 from './post07';
import post08Android from './post08-android';
import post08Ios from './post08-ios';
import { spendWiseMeta } from './project';

// 7 Python posts (both profiles), then the Android post and the iOS post:
// each profile reads 1/8 … 8/8.
export const spendWise = defineProject(spendWiseMeta, [
  post01,
  post02,
  post03,
  post04,
  post05,
  post06,
  post07,
  post08Android,
  post08Ios,
]);
