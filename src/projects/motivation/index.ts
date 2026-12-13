import { defineProject } from '../../lib/factories';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import post05Android from './post05-android';
import post05Ios from './post05-ios';
import { motivationMeta } from './project';

// 4 shared posts, then the Android post and the iOS post: each profile sees 5.
export const motivation = defineProject(motivationMeta, [post01, post02, post03, post04, post05Android, post05Ios]);
