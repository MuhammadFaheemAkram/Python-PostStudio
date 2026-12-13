import { BRAND, type Profile } from '../brand';
import { padNumber } from '../lib/factories';
import type { PostNumber } from '../types/post';

interface FooterProps {
  postNumber: PostNumber;
  /** The profile it is posted on: its role line and link. */
  profile: Profile;
}

export function Footer({ postNumber, profile }: FooterProps) {
  return (
    <footer className="post-footer">
      <div>
        <p className="post-author">{BRAND.author}</p>
        <p className="post-role">{profile.role}</p>
        <p className="post-site">{profile.website}</p>
      </div>
      <div className="post-count" aria-label={`Post ${postNumber.current} of ${postNumber.total}`}>
        <span className="post-count-label">post</span>
        <span className="post-count-value">
          <span className="text-py-blue">{padNumber(postNumber.current)}</span>
          <span className="text-py-line"> / </span>
          {padNumber(postNumber.total)}
        </span>
      </div>
    </footer>
  );
}
