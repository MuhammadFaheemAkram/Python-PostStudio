import type { PipelineLayoutData } from '../types/post';

/**
 * A path down through the layers on one rail, and what comes back up on a
 * second, dashed rail: a one-way data flow you can trace with a finger.
 */
export function PipelineLayout({ data }: { data: PipelineLayoutData }) {
  return (
    <div>
      <div className={`pipeline ${data.returnLabel ? 'pipeline-with-return' : ''}`}>
        <ol className="pipeline-steps">
          {data.steps.map((step, index) => (
            <li key={`${step.label}-${index}`} className="pipeline-step">
              <span className="pipeline-node" aria-hidden="true" />
              <div className="pipeline-text">
                <div className="flex items-baseline gap-4">
                  <span className="pipeline-label">{step.label}</span>
                  {step.layer ? <span className="pipeline-layer">{step.layer}</span> : null}
                </div>
                {step.detail ? <p className="pipeline-detail">{step.detail}</p> : null}
              </div>
            </li>
          ))}
        </ol>
        {data.returnLabel ? (
          <div className="pipeline-return" aria-label={`${data.returnLabel} flows back up`}>
            <span className="pipeline-return-head" aria-hidden="true" />
            <span className="pipeline-return-label">{data.returnLabel}</span>
          </div>
        ) : null}
      </div>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
