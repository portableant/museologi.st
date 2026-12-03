import React from "react";
import PropTypes from "prop-types";

const Publications = ({ publications = [] }) => {
    if (!Array.isArray(publications) || publications.length === 0) return null;

    return (
        <section className="content-module">
            <h4 className="content-module-title">Publications</h4>
            <ul className="content-module-list publication-list">
                {publications.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </section>
    );
};

Publications.propTypes = {
    publications: PropTypes.arrayOf(PropTypes.node),
};

export default Publications;