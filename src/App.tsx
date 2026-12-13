import { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { toBlob } from 'html-to-image';
import { CaptionPanel } from './components/CaptionPanel';
import { HeightMeter } from './components/HeightMeter';
import { EditorPanel } from './editor/EditorPanel';
import { PROFILES, PROFILE_IDS, type Profile } from './brand';
import { padNumber, postsFor } from './lib/factories';
import { projects } from './projects';
import { PostRenderer } from './renderer/PostRenderer';
import type { ProfileId, RenderablePost } from './types/post';

const CANVAS_BG = '#FAF7F0';
/** Upper bound on waiting for a paint, for when rAF is paused (hidden tab). */
const FRAME_FALLBACK_MS = 120;

function clonePost(post: RenderablePost): RenderablePost {
  return JSON.parse(JSON.stringify(post)) as RenderablePost;
}

/** e.g. python-movie-explorer-post-03-android.png */
function filenameFor(post: RenderablePost, profile: ProfileId): string {
  return `python-${post.project.id}-post-${padNumber(post.postNumber.current)}-${profile}.png`;
}

function parseProfile(value: string | null): ProfileId {
  return value === 'ios' ? 'ios' : 'android';
}

/**
 * Waits for two frames so layout and highlighting have settled. A timer is
 * always armed too: `requestAnimationFrame` never fires in a hidden tab, and a
 * batch export would otherwise hang the moment you switched away.
 */
function nextPaint(): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    };
    if (!document.hidden) {
      requestAnimationFrame(() => requestAnimationFrame(finish));
    }
    window.setTimeout(finish, FRAME_FALLBACK_MS);
  });
}

async function elementToBlob(element: HTMLElement): Promise<Blob> {
  const rect = element.getBoundingClientRect();
  const blob = await toBlob(element, {
    width: Math.ceil(rect.width),
    height: Math.ceil(rect.height),
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: CANVAS_BG,
  });
  if (!blob) {
    throw new Error('PNG export failed.');
  }
  return blob;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Renders a post off-screen at full width and captures it. */
async function renderPostToBlob(post: RenderablePost, profile: Profile): Promise<Blob> {
  const container = document.createElement('div');
  Object.assign(container.style, { position: 'fixed', left: '-100000px', top: '0', width: '1080px' });
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    root.render(<PostRenderer post={post} profile={profile} />);
    await document.fonts.ready;
    await nextPaint();
    const canvas = container.querySelector<HTMLElement>('.post-canvas');
    if (!canvas) {
      throw new Error('Off-screen canvas not found.');
    }
    return await elementToBlob(canvas);
  } finally {
    root.unmount();
    container.remove();
  }
}

function initialSelection(params: URLSearchParams) {
  const profile = parseProfile(params.get('profile'));
  let projectIndex = projects.findIndex((project) => project.meta.id === params.get('project'));
  if (projectIndex < 0) {
    projectIndex = 0;
  }
  const wanted = Number(params.get('post'));
  let postIndex = postsFor(projects[projectIndex], profile).findIndex((post) => post.postNumber.current === wanted);
  if (postIndex < 0) {
    postIndex = 0;
  }
  return { profile, projectIndex, postIndex };
}

function App() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const screenshotMode = params.get('screenshot') === 'true';
  const initial = useMemo(() => initialSelection(params), [params]);

  const [profileId, setProfileId] = useState<ProfileId>(initial.profile);
  const [projectIndex, setProjectIndex] = useState(initial.projectIndex);
  const [postIndex, setPostIndex] = useState(initial.postIndex);
  const [draft, setDraft] = useState(() =>
    clonePost(postsFor(projects[initial.projectIndex], initial.profile)[initial.postIndex]),
  );
  const [exportStatus, setExportStatus] = useState('');
  const canvasRef = useRef<HTMLDivElement>(null);

  const profile = PROFILES[profileId];
  const posts = useMemo(() => postsFor(projects[projectIndex], profileId), [projectIndex, profileId]);

  const select = (nextProfile: ProfileId, nextProject: number, nextPost: number) => {
    const visible = postsFor(projects[nextProject], nextProfile);
    const index = Math.min(Math.max(nextPost, 0), visible.length - 1);
    setProfileId(nextProfile);
    setProjectIndex(nextProject);
    setPostIndex(index);
    setDraft(clonePost(visible[index]));
    setExportStatus('');
    const url = new URL(window.location.href);
    url.searchParams.set('profile', nextProfile);
    url.searchParams.set('project', projects[nextProject].meta.id);
    url.searchParams.set('post', String(visible[index].postNumber.current));
    window.history.replaceState(null, '', url);
  };

  /** Switching profile keeps the same post when that profile shows it too. */
  const selectProfile = (nextProfile: ProfileId) => {
    const visible = postsFor(projects[projectIndex], nextProfile);
    const same = visible.findIndex((post) => post.id === draft.id);
    select(nextProfile, projectIndex, same >= 0 ? same : 0);
  };

  const handleExport = async () => {
    if (!canvasRef.current) {
      return;
    }
    setExportStatus('Exporting…');
    try {
      await document.fonts.ready;
      await nextPaint();
      const filename = filenameFor(draft, profileId);
      downloadBlob(await elementToBlob(canvasRef.current), filename);
      setExportStatus(`Downloaded ${filename}`);
    } catch (error) {
      console.error(error);
      setExportStatus('Export failed');
    }
  };

  const exportProject = async (profileIds: ProfileId[]) => {
    const project = projects[projectIndex];
    let count = 0;
    setExportStatus('Exporting…');
    try {
      for (const id of profileIds) {
        for (const post of postsFor(project, id)) {
          downloadBlob(await renderPostToBlob(post, PROFILES[id]), filenameFor(post, id));
          count += 1;
          setExportStatus(`Exporting… ${count}`);
          await new Promise((resolve) => window.setTimeout(resolve, 400));
        }
      }
      setExportStatus(`Downloaded ${count} images from ${project.meta.name}`);
    } catch (error) {
      console.error(error);
      setExportStatus('Batch export failed');
    }
  };

  if (screenshotMode) {
    return (
      <div className="screenshot-shell">
        <PostRenderer ref={canvasRef} post={draft} profile={profile} />
      </div>
    );
  }

  return (
    <div className="studio-shell">
      <EditorPanel
        projects={projects}
        posts={posts}
        profileId={profileId}
        projectIndex={projectIndex}
        postIndex={postIndex}
        post={draft}
        onSelectProfile={selectProfile}
        onSelectProject={(index) => select(profileId, index, 0)}
        onSelectPost={(index) => select(profileId, projectIndex, index)}
        onPostChange={(post) => {
          setDraft(post);
          setExportStatus('');
        }}
        onReset={() => select(profileId, projectIndex, postIndex)}
        onExport={handleExport}
        onExportProfile={() => exportProject([profileId])}
        onExportBoth={() => exportProject(PROFILE_IDS)}
        exportStatus={exportStatus}
      />
      <div className="canvas-wrap">
        <div className="canvas-column">
          <PostRenderer ref={canvasRef} post={draft} profile={profile} />
          <HeightMeter target={canvasRef} />
          {draft.linkedInCaption ? (
            <CaptionPanel text={draft.linkedInCaption} />
          ) : (
            <p className="caption-missing">
              No LinkedIn text yet. Every post needs one: add <code>linkedInCaption</code> to its file.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
