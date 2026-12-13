import { definePost } from '../../lib/factories';

// The project's Android post: only on the Android · Flutter profile, last.
export default definePost({
  audience: 'android',
  title: 'The Android app,\non the real API',
  highlightWord: 'real API',
  subtitle: 'What changed in the app when the fake went away.',
  layout: 'pipeline',
  quote: 'The takeaway, as a docstring.',
  layoutData: {
    steps: [
      { label: 'Screen', layer: 'UI', detail: 'unchanged' },
      { label: 'Repository', layer: 'data', detail: 'same interface' },
      { label: 'Retrofit service', layer: 'network', detail: 'replaces the fake' },
    ],
    returnLabel: 'state',
  },
  linkedInCaption: `Project NN • Post N/N — Project Name (Android + Python API)

…

#AndroidDev #Kotlin #JetpackCompose #Python #FastAPI #LearningInPublic`,
});
