import { useState } from 'react';

export default function BlogApp() {
    const [postText, setPostText] = useState('');
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'Campus Admin',
            content: 'Welcome to the student feed! Share what you are building today.',
            likes: 2,
            liked: false,
            isOwnPost: false,
        },
    ]);

    function handleCreatePost(e) {
        e.preventDefault();
        if (!postText.trim()) return;

        const newPost = {
            id: Date.now(),
            author: 'You',
            content: postText.trim(),
            likes: 0,
            liked: false,
            isOwnPost: true,
        };

        setPosts([newPost, ...posts]);
        setPostText('');
    }

    function handleToggleLike(id) {
        setPosts(
            posts.map((post) => {
                if (post.id !== id) return post;
                const nextLiked = !post.liked;
                return {
                    ...post,
                    liked: nextLiked,
                    likes: nextLiked ? post.likes + 1 : post.likes - 1,
                };
            })
        );
    }

    function handleDeletePost(id) {
        setPosts(posts.filter((post) => post.id !== id));
    }

    return (
        <section className="card">
            <h2>Blog Application (Mini Twitter)</h2>

            <form onSubmit={handleCreatePost} className="form-group">
                <textarea
                    rows="3"
                    placeholder="What's happening?"
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    required
                />
                <button type="submit" className="btn-primary">
                    Post Tweet
                </button>
            </form>

            <h3>Feed ({posts.length})</h3>

            {posts.length === 0 ? (
                <p className="empty-msg">No posts yet. Be the first to post!</p>
            ) : (
                <div className="feed">
                    {posts.map((post) => (
                        <article key={post.id} className="post-card">
                            <div className="post-header">
                                <strong>{post.author}</strong>
                                {post.isOwnPost && <span className="own-tag">Your Post</span>}
                            </div>

                            <p className="post-content">{post.content}</p>

                            <div className="post-actions">
                                <button
                                    type="button"
                                    className={post.liked ? 'btn-like liked' : 'btn-like'}
                                    onClick={() => handleToggleLike(post.id)}
                                >
                                    {post.liked ? '♥ Liked' : '♡ Like'} ({post.likes})
                                </button>

                                {post.isOwnPost && (
                                    <button
                                        type="button"
                                        className="btn-danger"
                                        onClick={() => handleDeletePost(post.id)}
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}