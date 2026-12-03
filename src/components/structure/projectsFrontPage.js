import React from 'react';
import {graphql, useStaticQuery} from 'gatsby';
import PostCardFront from "./post-card-front";
import {Container, Row} from 'react-bootstrap';

const query = graphql`
  {
    allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      limit: 3
      filter: { frontmatter: { section: { eq: "projects" } } }
    ) {
      edges {
        node {
          ...ProjectCardFrontmatterFragment
          id
        }
      }
    }
  }
`;

const LatestProjects = () => {
    const data = useStaticQuery(query);
    const posts = data.allMarkdownRemark.edges;
    return (
      <Container className="px-0">
        <Row className="g-4">
          {posts.map(({ node }) => (
            <PostCardFront key={node.id} post={node} />
          ))}
        </Row>
      </Container>
    );
};
export default LatestProjects;
