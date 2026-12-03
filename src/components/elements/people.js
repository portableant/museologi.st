import React from "react";
import PropTypes from "prop-types";

const ListSection = ({ title, items }) =>
    items && items.length > 0 && (
        <section className="content-module">
            <h4 className="content-module-title">{title}</h4>
            <ul className="content-module-list">
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </section>
    );

const Partners = ({ collaborators = [], partners = [] }) => (
    <div>
        <ListSection title="People I worked with" items={collaborators} />
        <ListSection title="Institutional Partners" items={partners} />
    </div>
);

Partners.propTypes = {
    collaborators: PropTypes.arrayOf(PropTypes.string),
    partners: PropTypes.arrayOf(PropTypes.string),
};

export default Partners;
