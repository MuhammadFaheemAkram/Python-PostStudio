import { definePost } from '../../lib/factories';

// The project's iOS post: only on the iOS profile, last.
export default definePost({
  audience: 'ios',
  title: 'The iOS app,\non the real API',
  highlightWord: 'real API',
  subtitle: 'What changed in the app when the fake went away.',
  layout: 'pipeline',
  quote: 'The takeaway, as a docstring.',
  layoutData: {
    steps: [
      { label: 'View', layer: 'UI', detail: 'unchanged' },
      { label: 'Repository', layer: 'data', detail: 'same protocol' },
      { label: 'URLSession client', layer: 'network', detail: 'replaces the fake' },
    ],
    returnLabel: 'state',
  },
  linkedInCaption: `Project NN • Post N/N — Project Name (iOS + Python API)

…

#iOSDev #Swift #SwiftUI #Python #FastAPI #LearningInPublic`,
});
