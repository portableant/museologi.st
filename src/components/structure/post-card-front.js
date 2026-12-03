import React from "react";
import PropTypes from "prop-types";
import { Card, Col } from "react-bootstrap";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const trimTitle = (title, maxLength = 80, sliceLength = 40) => {
    if (title.length > maxLength) {
        const trimmed = title.slice(0, sliceLength);
        const lastSpace = trimmed.lastIndexOf(" ");
        return trimmed.slice(0, lastSpace) + "...";
    }
    return title;
};

const PostCardFront = ({ post }) => {
    const { featuredImg, title, slug, date } = post.frontmatter;
    const image = getImage(featuredImg);

    return (
        <Col lg={4} md={6} className="mb-4">
            <Card className="content-card h-100 border-0">
                {image ? (
                    <GatsbyImage
                        className="content-card-image card-img-top"
                        image={image}
                        alt={title || "Post image"}
                    />
                ) : (
                    <div className="content-card-image card-img-top bg-secondary" />
                )}
                <Card.Body className="d-flex flex-column">
                    <p className="card-date">{date}</p>
                    <Card.Title as="h3">
                        <Link to={slug} className="stretched-link">
                            {trimTitle(title)}
                        </Link>
                    </Card.Title>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                </Card.Body>
            </Card>
        </Col>
    );
};

PostCardFront.propTypes = {
    post: PropTypes.shape({
        frontmatter: PropTypes.shape({
            featuredImg: PropTypes.object,
            title: PropTypes.string.isRequired,
            slug: PropTypes.string.isRequired,
            date: PropTypes.string.isRequired,
        }).isRequired,
    }).isRequired,
};

export default PostCardFront;