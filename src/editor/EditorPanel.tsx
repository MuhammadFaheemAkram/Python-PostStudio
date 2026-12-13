import { useEffect, useState, type ReactNode } from 'react';
import { PROFILES, PROFILE_IDS } from '../brand';
import { audienceOf, createDefaultLayoutData, padNumber } from '../lib/factories';
import { LAYOUTS, layoutInfo } from '../lib/layoutRegistry';
import type { Audience, PostLayout, ProfileId, Project, RenderablePost } from '../types/post';

interface EditorPanelProps {
  projects: Project[];
  /** The current project's posts, as the current profile sees them. */
  posts: RenderablePost[];
  profileId: ProfileId;
  projectIndex: number;
  postIndex: number;
  post: RenderablePost;
  onSelectProfile: (profile: ProfileId) => void;
  onSelectProject: (index: number) => void;
  onSelectPost: (index: number) => void;
  onPostChange: (post: RenderablePost) => void;
  onReset: () => void;
  onExport: () => void;
  onExportProfile: () => void;
  onExportBoth: () => void;
  exportStatus: string;
}

const AUDIENCE_LABEL: Record<Audience, string> = {
  both: 'Python post: both profiles',
  android: 'Android post: Android · Flutter profile only',
  ios: 'iOS post: iOS profile only',
};

const AUDIENCE_TAG: Record<Audience, string> = {
  both: 'py',
  android: 'android',
  ios: 'ios',
};

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="editor-label">{label}</span>
      {children}
      {hint ? <span className="editor-hint">{hint}</span> : null}
    </label>
  );
}

/**
 * Pick a project and a post, edit any field live, export. The layout's data is
 * edited as JSON, which works for every layout (including new ones) with no
 * per-layout form to maintain; it applies as soon as it parses.
 */
export function EditorPanel(props: EditorPanelProps) {
  const { projects, posts, profileId, projectIndex, postIndex, post, onPostChange } = props;
  const project = projects[projectIndex];
  const [json, setJson] = useState(() => JSON.stringify(post.layoutData, null, 2));
  const [jsonError, setJsonError] = useState('');

  // A different post (or layout) was loaded: show its data.
  useEffect(() => {
    setJson(JSON.stringify(post.layoutData, null, 2));
    setJsonError('');
  }, [post.id, post.layout]);

  const update = (patch: Partial<RenderablePost>) => onPostChange({ ...post, ...patch } as RenderablePost);

  const handleJson = (value: string) => {
    setJson(value);
    try {
      update({ layoutData: JSON.parse(value) } as Partial<RenderablePost>);
      setJsonError('');
    } catch (error) {
      setJsonError(error instanceof Error ? error.message : 'Invalid JSON');
    }
  };

  const handleLayout = (layout: PostLayout) =>
    onPostChange({ ...post, layout, layoutData: createDefaultLayoutData(layout) } as RenderablePost);

  return (
    <aside className="editor-panel" aria-label="Post editor">
      <div className="editor-heading">
        <div>
          <p className="editor-eyebrow">Python Post Studio</p>
          <p className="editor-title">
            Project {padNumber(project.meta.number)} · {project.meta.name}
          </p>
        </div>
      </div>

      <section className="editor-section">
        <div>
          <span className="editor-label">Posting on</span>
          <div className="profile-switch" role="radiogroup" aria-label="Profile">
            {PROFILE_IDS.map((id) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={id === profileId}
                className={`profile-option ${id === profileId ? 'profile-option-on' : ''}`}
                onClick={() => props.onSelectProfile(id)}
              >
                {PROFILES[id].label}
              </button>
            ))}
          </div>
          <span className="editor-hint">
            Changes the byline and the numbering. Python posts show on both; each client post on its own profile.
          </span>
        </div>
        <Field label="Project">
          <select
            className="editor-input"
            value={projectIndex}
            onChange={(event) => props.onSelectProject(Number(event.target.value))}
          >
            {projects.map((item, index) => (
              <option key={item.meta.id} value={index}>
                {padNumber(item.meta.number)} · {item.meta.name}
              </option>
            ))}
          </select>
        </Field>
        <div className="post-picker" role="list" aria-label="Posts">
          {posts.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="listitem"
              className={`post-pick ${index === postIndex ? 'post-pick-on' : ''}`}
              onClick={() => props.onSelectPost(index)}
            >
              <span className="post-pick-number">{padNumber(item.postNumber.current)}</span>
              <span className="post-pick-title">{item.title.replace(/\n/g, ' ')}</span>
              <span className="post-pick-layout">
                <span className={`post-pick-audience post-pick-audience-${audienceOf(item)}`}>
                  {AUDIENCE_TAG[audienceOf(item)]}
                </span>{' '}
                {layoutInfo(item.layout).name}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="editor-section">
        <Field label="Title" hint="Use a new line for a line break.">
          <textarea
            className="editor-input editor-textarea-sm"
            value={post.title}
            onChange={(event) => update({ title: event.target.value })}
          />
        </Field>
        <Field label="Highlighted word">
          <input
            className="editor-input"
            value={post.highlightWord ?? ''}
            onChange={(event) => update({ highlightWord: event.target.value || undefined })}
          />
        </Field>
        <Field label="Subtitle (the post's description)">
          <textarea
            className="editor-input editor-textarea-sm"
            value={post.subtitle ?? ''}
            onChange={(event) => update({ subtitle: event.target.value || undefined })}
          />
        </Field>
        <Field label="Posted on">
          <select
            className="editor-input"
            value={audienceOf(post)}
            onChange={(event) => update({ audience: event.target.value as Audience })}
          >
            {(Object.keys(AUDIENCE_LABEL) as Audience[]).map((audience) => (
              <option key={audience} value={audience}>
                {AUDIENCE_LABEL[audience]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Takeaway (docstring)">
          <textarea
            className="editor-input editor-textarea-sm"
            value={post.quote}
            onChange={(event) => update({ quote: event.target.value })}
          />
        </Field>
      </section>

      <section className="editor-section">
        <Field label="Layout" hint={layoutInfo(post.layout).description}>
          <select
            className="editor-input"
            value={post.layout}
            onChange={(event) => handleLayout(event.target.value as PostLayout)}
          >
            {LAYOUTS.map((layout) => (
              <option key={layout.id} value={layout.id}>
                {layout.category} · {layout.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Layout data (JSON)" hint={jsonError ? `Not applied: ${jsonError}` : 'Applied as you type.'}>
          <textarea
            className={`editor-input editor-code ${jsonError ? 'editor-input-error' : ''}`}
            spellCheck={false}
            value={json}
            onChange={(event) => handleJson(event.target.value)}
          />
        </Field>
      </section>

      <section className="editor-section">
        <Field label="LinkedIn post text">
          <textarea
            className="editor-input editor-textarea-lg"
            value={post.linkedInCaption ?? ''}
            onChange={(event) => update({ linkedInCaption: event.target.value || undefined })}
          />
        </Field>
      </section>

      <section className="editor-section editor-actions">
        <button className="button-primary" type="button" onClick={props.onExport}>
          Export this post (PNG)
        </button>
        <button className="button-secondary" type="button" onClick={props.onExportProfile}>
          Export all {posts.length} in {project.meta.name} ({profileId})
        </button>
        <button className="button-secondary" type="button" onClick={props.onExportBoth}>
          Export {project.meta.name} for both profiles
        </button>
        <button className="button-ghost" type="button" onClick={props.onReset}>
          Discard edits to this post
        </button>
        {props.exportStatus ? <p className="editor-status">{props.exportStatus}</p> : null}
      </section>
    </aside>
  );
}
