import { definePost } from '../../lib/factories';

// A Python post: shown on both profiles (audience defaults to 'both').
export default definePost({
  title: 'The hook,\non two lines',
  highlightWord: 'hook',
  subtitle: 'The post’s one-line description.',
  layout: 'reflection',
  quote: 'The takeaway, as a docstring.',
  layoutData: {
    statement: 'The idea in one sentence.',
    points: ['First point', 'Second point', 'Third point'],
  },
  linkedInCaption: `Project NN • Post 1/N — Project Name API (Python)

The hook.

→ point
→ point

The question? 👇

#Python #FastAPI #BackendDevelopment #LearningInPublic`,
});
