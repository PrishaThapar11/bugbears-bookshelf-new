import PostCard from './PostCard';

export default function PostShelves({ posts }) {
  return (
    <div className="flatshelf">
      <div className="flatstack">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}