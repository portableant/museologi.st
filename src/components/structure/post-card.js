import React from "react";
import { Card, Col, Badge } from "react-bootstrap";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const PostCard = ({ post }) => {
    const { frontmatter } = post;
    const { featuredImg, title, slug, date, institution } = frontmatter;
    const image = getImage(featuredImg);

    return (
        <Col lg={4} md={6} className="mb-4">
            <Card className="content-card h-100 border-0">
                {image && (
                    <GatsbyImage
                        className="content-card-image card-img-top"
                        image={image}
                        alt={title}
                    />
                )}
                <Card.Body className="d-flex flex-column">
                    {date && <p className="card-date">{date}</p>}
                    <Card.Title as="h2">
                        <Link to={slug} className="stretched-link">{title}</Link>
                    </Card.Title>
                    {institution && (
                        <Badge bg="light" text="dark" className="align-self-start mt-2 rounded-0">
                            {institution}
                        </Badge>
                    )}
                    <span className="card-arrow" aria-hidden="true">↗</span>
                </Card.Body>
            </Card>
        </Col>
    );
};

export default PostCard;