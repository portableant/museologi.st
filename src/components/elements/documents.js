import React from "react"
import PropTypes from "prop-types"
import {Link} from "gatsby";

const Documents = ({documents = []}) => (
    Array.isArray(documents) && documents.length > 0 ? (
        <section className="content-module">
            <h4 className="content-module-title">Documents and files</h4>
            <ul className="content-module-list">
                {documents.map((item) => (
                    <li key={`${item.location}-${item.title}`}>
                        <Link to={item.location}>{item.title}</Link>
                        <span className="content-module-meta">{item.type}</span>
                    </li>
                ))}
            </ul>
        </section>
    ) : null
)

Documents.propTypes = {
    documents: PropTypes.arrayOf(PropTypes.shape({
        location: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        type: PropTypes.string,
    }))
}

export default Documents