import { definePost } from '../../lib/factories';

// 8 — Production: Docker Compose stack, nginx cache, OpenTelemetry across processes.
export default definePost({
  title: 'One request, one trace',
  highlightWord: 'one trace',
  subtitle: 'One Compose stack, and one trace through every process in it.',
  layout: 'pipeline',
  quote: 'A request id tells you something happened. A trace tells you where the time went.',
  layoutData: {
    steps: [
      { label: 'nginx', layer: 'proxy', detail: 'served 97.7 % of catalog reads from its cache' },
      { label: 'API × 2', layer: 'FastAPI', detail: 'a SERVER span per request, X-Trace-Id in the answer' },
      { label: 'asyncpg', layer: 'PostgreSQL', detail: 'a CLIENT span for every query' },
      { label: 'Redis', layer: 'queue', detail: 'the job carries the W3C traceparent' },
      { label: 'arq worker', layer: 'job', detail: 'a CONSUMER span, in the same trace' },
    ],
    returnLabel: 'trace',
    note: '300 simulated learners: 282 requests/s and 0 errors, with a replica restarted mid-run.',
  },
  linkedInCaption: `Project 04 • Post 8/9 — DevJourney API (Python)

The last phase was production: everything the API needs, running together, under load.

Docker Compose runs one image in several roles: a migration that runs once, the catalog import, two API replicas, and the worker. Around them: nginx, PostgreSQL, Redis and Jaeger.

🔭 Tracing with OpenTelemetry
A trace is a tree of timed steps (spans): one for the request, one per SQL query, one per Redis call. When the API queues a job, the trace context travels inside the job's arguments as a W3C traceparent string, so the worker's span joins the same trace. In Jaeger, one request reads like a timeline across three processes.

Every response carries X-Trace-Id, and the logs carry it too: from a bug report to the exact trace.

🧱 nginx as a shared cache
The public catalog is the same for everyone, so nginx caches it and follows the API's Cache-Control. One request fills a miss while the others wait, and stale copies are served while one background request refreshes them.

📊 The load test: 300 simulated learners on one MacBook
→ 282 requests per second, 0 errors, p50 around 8 ms
→ 97.7 % of catalog reads served by nginx
→ one replica restarted mid-run: still 0 failed requests (nginx retried on the other one), but about 20 s of higher latency while it warmed up
→ tracing every request cost under 1 ms of p50

What broke on the way:
→ the SQLAlchemy instrumentation checks its supported versions. We ran a newer SQLAlchemy, so it traced nothing, with one log line. Now a test checks that SQL spans really appear.
→ nginx cached the headers too: every cache hit repeated the request id of the request that filled it.
→ an edit to nginx.conf didn't reach the container: a single-file bind mount follows the file's inode, and the editor wrote a new file.

Next: the mobile apps on the real API.

What's your first tool when a request is slow in production? 👇

#Python #FastAPI #OpenTelemetry #Observability #Docker #DockerCompose #nginx #BackendDevelopment #LearningInPublic`,
});
