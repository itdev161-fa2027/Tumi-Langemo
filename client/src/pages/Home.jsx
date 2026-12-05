import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const Home = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Wait until the user stops typing for 400ms before searching
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts(debouncedSearch);
        setPosts(data);
        setError(null);
      } catch (err) {
        setError(
          'Failed to load posts. Make sure the backend server is running.'
        );
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [debouncedSearch]);

  const handleClear = () => {
    setSearch('');
    setDebouncedSearch('');
  };

  // The search box stays on the page, so only this part changes while loading
  let content;
  if (loading) {
    content = <div className="loading">Loading posts...</div>;
  } else if (error) {
    content = <div className="error">{error}</div>;
  } else if (posts.length === 0) {
    content = (
      <div className="no-posts">
        <p>
          {debouncedSearch
            ? `No posts found for "${debouncedSearch}".`
            : 'No posts yet. Check back later!'}
        </p>
      </div>
    );
  } else {
    content = (
      <div className="posts-list">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    );
  }

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search posts by title or body..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button type="button" onClick={handleClear}>
            Clear
          </button>
        )}
      </div>

      {content}
    </div>
  );
};

export default Home;