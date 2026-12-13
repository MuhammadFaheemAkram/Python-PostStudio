import { BRAND } from '../brand';
import { padNumber } from '../lib/factories';
import type { Audience } from '../types/post';
import { PromptMark } from './PromptMark';

interface HeaderProps {
  seriesName: string;
  projectName: string;
  projectNumber: number;
  audience: Audience;
}

const CLIENT_TAG: Record<Audience, string | null> = {
  both: null,
  android: 'the Android app',
  ios: 'the iOS app',
};

/**
 * The series on the left, the project on the right, as plain type: no pills.
 * A client post (the Android or iOS one at the end of a project) says so
 * under the project name.
 */
export function Header({ seriesName, projectName, projectNumber, audience }: HeaderProps) {
  const clientTag = CLIENT_TAG[audience];
  return (
    <header className="post-header" aria-label="Series and project">
      <div className="flex items-start gap-4">
        <PromptMark size={46} />
        <div>
          <p className="post-series">{seriesName}</p>
          <p className="post-credentials">{BRAND.credentials.join('  ·  ')}</p>
        </div>
      </div>
      <div className="post-project" aria-label={`Project ${padNumber(projectNumber)}: ${projectName}`}>
        <span className="post-project-number">project {padNumber(projectNumber)}</span>
        <span className="post-project-name">{projectName}</span>
        {clientTag ? <span className="post-project-client">+ {clientTag}</span> : null}
      </div>
    </header>
  );
}
