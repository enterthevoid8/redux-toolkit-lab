import React, { useState } from 'react';
import Section from '../../components/Section';
import { useAddPostMutation, useGetPostsQuery } from './postsApi';

export default function PostsDemo() {
  const [title, setTitle] = useState('Redux Toolkit demo post');
  const { data: posts = [], isLoading, isError } = useGetPostsQuery();
  const [addPost, { isLoading: isAdding, isSuccess }] = useAddPostMutation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    await addPost({ title, body: 'Created from RTK Query mutation demo', userId: 1 });
    setTitle('');
  };

  return (
    <Section
      title="9. RTK Query Mutation"
      concept="Mutations are used for create/update/delete requests. invalidatesTags can refresh cached query data automatically."
    >
      <form className="row" onSubmit={handleSubmit}>
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Post title" />
        <button disabled={isAdding}>{isAdding ? 'Adding...' : 'Add post mutation'}</button>
      </form>
      {isSuccess && <p className="success">Mutation completed. JSONPlaceholder returns a fake created post.</p>}
      {isLoading && <p>Loading posts...</p>}
      {isError && <p className="error">Could not load posts.</p>}
      <ul className="list compact">
        {posts.map((post) => (
          <li key={post.id} className="list-item">{post.title}</li>
        ))}
      </ul>
    </Section>
  );
}
