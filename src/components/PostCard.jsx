import { Link } from 'react-router-dom';
import { ArrowLong } from './Icons';
import { formatDate } from '../data/posts';

// One journal post in a grid: cover image, type, date, title and summary.
export default function PostCard({ post }) {
  return (
    <Link to={`/journal/${post.slug}`} className="post-card">
      <div className="post-card__media">
        <img src={post.cover} alt={post.coverAlt} loading="lazy" />
        <span className="pill post-card__type">{post.type}</span>
      </div>
      <time className="post-card__date" dateTime={post.date}>{formatDate(post.date)}</time>
      <h3 className="post-card__title">{post.title}</h3>
      <p className="post-card__summary">{post.summary}</p>
      <span className="post-card__more">
        Read <ArrowLong width={22} />
      </span>
    </Link>
  );
}
