import { forwardRef } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { QuoteComment } from '../components/QuoteComment';
import { Title } from '../components/Title';
import { BroadcastLayout } from '../layouts/BroadcastLayout';
import { ChecklistLayout } from '../layouts/ChecklistLayout';
import { CodeLayout } from '../layouts/CodeLayout';
import { PipelineLayout } from '../layouts/PipelineLayout';
import { PitfallLayout } from '../layouts/PitfallLayout';
import { ProjectHeroLayout } from '../layouts/ProjectHeroLayout';
import { ReflectionLayout } from '../layouts/ReflectionLayout';
import { StatsLayout } from '../layouts/StatsLayout';
import { VersusLayout } from '../layouts/VersusLayout';
import { ForkLayout } from '../layouts/ForkLayout';
import { SequenceLayout } from '../layouts/SequenceLayout';
import { TimelineLayout } from '../layouts/TimelineLayout';
import { TruthTableLayout } from '../layouts/TruthTableLayout';
import { SeriesGridLayout } from '../layouts/SeriesGridLayout';
import { WeekStripLayout } from '../layouts/WeekStripLayout';
import { BridgeLayout } from '../layouts/BridgeLayout';
import { DepsLayout } from '../layouts/DepsLayout';
import { EndpointsLayout } from '../layouts/EndpointsLayout';
import { TreeLayout } from '../layouts/TreeLayout';
import { PromptMark } from '../components/PromptMark';
import { audienceOf } from '../lib/factories';
import type { Profile } from '../brand';
import type { RenderablePost } from '../types/post';

function renderLayout(post: RenderablePost) {
  switch (post.layout) {
    case 'projectHero':
      return <ProjectHeroLayout data={post.layoutData} />;
    case 'deps':
      return <DepsLayout data={post.layoutData} />;
    case 'endpoints':
      return <EndpointsLayout data={post.layoutData} />;
    case 'bridge':
      return <BridgeLayout data={post.layoutData} />;
    case 'tree':
      return <TreeLayout data={post.layoutData} />;
    case 'pipeline':
      return <PipelineLayout data={post.layoutData} />;
    case 'versus':
      return <VersusLayout data={post.layoutData} />;
    case 'code':
      return <CodeLayout data={post.layoutData} />;
    case 'broadcast':
      return <BroadcastLayout data={post.layoutData} />;
    case 'pitfall':
      return <PitfallLayout data={post.layoutData} />;
    case 'stats':
      return <StatsLayout data={post.layoutData} />;
    case 'checklist':
      return <ChecklistLayout data={post.layoutData} />;
    case 'reflection':
      return <ReflectionLayout data={post.layoutData} />;
    case 'truthTable':
      return <TruthTableLayout data={post.layoutData} />;
    case 'sequence':
      return <SequenceLayout data={post.layoutData} />;
    case 'fork':
      return <ForkLayout data={post.layoutData} />;
    case 'timeline':
      return <TimelineLayout data={post.layoutData} />;
    case 'weekStrip':
      return <WeekStripLayout data={post.layoutData} />;
    case 'seriesGrid':
      return <SeriesGridLayout data={post.layoutData} />;
    default:
      return post satisfies never;
  }
}

/**
 * One post, framed the same way every time: header, title, the layout, the
 * takeaway, footer. 1080px wide; the height follows the content.
 */
export const PostRenderer = forwardRef<HTMLDivElement, { post: RenderablePost; profile: Profile }>(function PostRenderer(
  { post, profile },
  ref,
) {
  const accessibleTitle = post.title.replace(/\s+/g, ' ').trim();
  return (
    <main ref={ref} className="post-canvas" aria-label={`${accessibleTitle}: social graphic`}>
      <PromptMark size={460} className="post-watermark" />
      <Header
        seriesName={post.seriesName}
        projectName={post.projectName}
        projectNumber={post.projectNumber}
        audience={audienceOf(post)}
      />

      <section className="mt-12 shrink-0">
        <Title title={post.title} highlightWord={post.highlightWord} />
        {post.subtitle ? <p className="post-subtitle">{post.subtitle}</p> : null}
      </section>

      <section className="post-center">{renderLayout(post)}</section>

      <QuoteComment quote={post.quote} />
      <Footer postNumber={post.postNumber} profile={profile} />
    </main>
  );
});
