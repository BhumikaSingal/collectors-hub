import React from 'react';
import { Container, Typography, Card, CardContent, CardMedia, Box } from '@mui/material';
import posts from '../data/posts.json';
import type { Post } from '../types';

const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  return (
    <Card>
      {post.image ? (
        <CardMedia component="img" height="200" image={post.image} alt={post.caption} />
      ) : (
        <CardMedia component="img" height="200" image="/assets/hero.png" alt="placeholder" />
      )}
      <CardContent>
        <Typography variant="subtitle1">{post.user.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {post.caption}
        </Typography>
      </CardContent>
    </Card>
  );
};

const CommunityPage: React.FC = () => {
  const data: Post[] = posts as Post[];
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom>
        Community Feed
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 2 }}>
        {data.map((p) => (
          <Box key={p.id}>
            <PostCard post={p} />
          </Box>
        ))}
      </Box>
    </Container>
  );
};

export default CommunityPage;
