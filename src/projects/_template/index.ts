import { defineProject } from '../../lib/factories';
import post01 from './post01';
import postAndroid from './post-android';
import postIos from './post-ios';
import { templateMeta } from './project';

// Python posts first, then the Android post, then the iOS post. Each profile
// numbers only what it shows, so both read "1/N … N/N".
export const template = defineProject(templateMeta, [post01, postAndroid, postIos]);
