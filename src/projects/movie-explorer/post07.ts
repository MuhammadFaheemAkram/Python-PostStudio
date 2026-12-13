import { definePost } from '../../lib/factories';

// 7 — Stage 2 of the deploy: the API as a Docker image, and what each line buys.
export default definePost({
  title: 'Ship the machine, not the steps',
  highlightWord: 'the machine',
  subtitle: 'Render used to run my build steps. Now it runs my image.',
  layout: 'checklist',
  quote: 'If it only runs on one machine, ship the machine.',
  layoutData: {
    items: [
      'Python 3.15 is one line in the Dockerfile, not a version the host has to support',
      'Dependencies are copied before the code, so a code change doesn’t reinstall them',
      '.dockerignore keeps .env, the tests and the venv out of the image',
      'Secrets arrive at run time as environment variables, never baked in',
      'The app runs as a non-root user that can’t modify its own code',
      'uvicorn runs as PID 1, so a stop is a clean shutdown in under half a second',
      'No admin key, no start: the same fail-closed check as on Render',
    ],
  },
  linkedInCaption: `Project 01 • Post 7/8 — Movie Explorer API (Python)

The first deploy worked, but it depended on Render: their Python versions, their build step, their start command.

So I did it again, as a Docker image.

The Android analogy that made it click for me:
→ the Dockerfile is build.gradle
→ the image is the signed APK: built once, read-only, versioned
→ a container is the app running on a phone
→ one image can run as many containers as you want, like one APK on many phones

What the Dockerfile does, and why:
→ python:3.15-slim as the base, so the Python version is mine to choose
→ requirements.txt is copied and installed before the code: Docker caches each step, so changing a .py file doesn't reinstall every package
→ .dockerignore keeps .env, .venv, the tests and the docs out of the image
→ secrets are passed when the container starts, never written into the image
→ the app runs as appuser, not root, and the code files stay owned by root, so the app can't change itself
→ uvicorn is PID 1, so it receives the stop signal directly and shuts down cleanly
→ a HEALTHCHECK on /health, so docker ps shows healthy or unhealthy

Checked locally before Render ever saw it: no key, the container refuses to start. With the key, migrations run, /health answers 200, a POST without the key gets 401, with it 201.

Honest note: the image is about 413 MB. A multi-stage build and fewer extras could roughly halve it. That's on the list.

The lesson: "works on my machine" stops being an excuse when the machine is the thing you ship.

Next post: the Android app moves onto the real API.

🔗 Source code: link in the first comment.

Docker for backends: did it click for you right away, or after a few tries? 👇

#Python #Docker #FastAPI #DevOps #Deployment #Containers #BackendDevelopment #LearningInPublic`,
});
