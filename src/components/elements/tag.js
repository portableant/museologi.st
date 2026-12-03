import React from "react"
import {kebabCase, startCase} from "lodash";
import PropTypes from "prop-types"
import {Container} from "react-bootstrap";
import {Link} from "gatsby";

const Tags = ({tags = []}) => {
    if (!Array.isArray(tags) || tags.length === 0) {
        return null;
    }

    return (
        <aside className="article-tags" aria-labelledby="article-tags-heading">
            <Container className="article-tags-inner">
                <p id="article-tags-heading" className="article-tags-label">Filed under</p>
                <div className="article-tags-list">
                    {tags.map((item) => (
                        <Link
                            to={`/tags/${kebabCase(item)}/`}
                            className="tag-chip"
                            key={item}
                        >
                            {startCase(item)}
                        </Link>
                    ))}
                </div>
            </Container>
        </aside>
    );
};

Tags.propTypes = {
    tags: PropTypes.arrayOf(PropTypes.string)
}

export default Tags;