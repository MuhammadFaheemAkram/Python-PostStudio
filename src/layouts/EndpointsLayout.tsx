import type { EndpointsLayoutData, HttpMethod } from '../types/post';

/** Splits a path so its `{params}` can be tinted. */
function PathText({ path }: { path: string }) {
  const parts = path.split(/(\{[^}]+\})/g);
  return (
    <span className="endpoint-path">
      {parts.map((part, index) =>
        part.startsWith('{') ? (
          <span key={index} className="endpoint-param">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </span>
  );
}

const METHOD_CLASS: Record<HttpMethod, string> = {
  GET: 'method-get',
  POST: 'method-post',
  PUT: 'method-patch',
  PATCH: 'method-patch',
  DELETE: 'method-delete',
  WS: 'method-ws',
};

/**
 * The API's surface, one route per hairline row: the method in its colour,
 * the path with its parameters tinted, what it does. A key marks the routes
 * that need credentials.
 */
export function EndpointsLayout({ data }: { data: EndpointsLayoutData }) {
  const anyAuth = data.endpoints.some((endpoint) => endpoint.auth);
  const authLabel = data.authLabel ?? 'needs a signed-in user';
  return (
    <div>
      {data.base ? <p className="endpoint-base">{data.base}</p> : null}
      <ul className="endpoints">
        {data.endpoints.map((endpoint, index) => (
          <li
            key={`${endpoint.method}-${endpoint.path}-${index}`}
            className={`endpoint ${endpoint.highlighted ? 'endpoint-on' : ''}`}
          >
            <span className={`endpoint-method ${METHOD_CLASS[endpoint.method]}`}>{endpoint.method}</span>
            <span className="min-w-0">
              <PathText path={endpoint.path} />
              <span className="endpoint-what">{endpoint.what}</span>
            </span>
            <span className="endpoint-auth" aria-label={endpoint.auth ? authLabel : undefined}>
              {endpoint.auth ? <KeyGlyph /> : null}
            </span>
          </li>
        ))}
      </ul>
      {anyAuth ? (
        <p className="endpoint-legend">
          <KeyGlyph /> {authLabel}
        </p>
      ) : null}
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}

function KeyGlyph() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" className="inline-block shrink-0">
      <circle cx="8" cy="13" r="5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      <path d="M13 13 H23 M19 13 V17 M23 13 V16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
