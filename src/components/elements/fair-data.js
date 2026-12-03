import React from "react";
import PropTypes from "prop-types";
import Image from "react-bootstrap/Image";

const FairData = ({
    zenodo_doi = "",
    github_repo = [],
    project_website = "",
    deposited_archive = [],
}) => (
    <div className="project-details">
        {project_website && (
            <a href={project_website} className="section-link project-site-link">
                Visit project website <span aria-hidden="true">↗</span>
            </a>
        )}

        {deposited_archive && deposited_archive.length > 0 && (
            <section className="content-module">
                <h4 className="content-module-title">Deposited archive</h4>
                <ul className="content-module-list">
                    {deposited_archive.map((item) => (
                        <li key={`${item.url}-${item.title}`}>
                            <a href={item.url}>{item.title}</a>
                            <span className="content-module-meta">
                                {item.holder}{item.doi && ` · DOI: ${item.doi}`}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>
        )}

        {(zenodo_doi || (github_repo && github_repo.length > 0)) && (
            <section className="content-module">
                <h4 className="content-module-title">Data sources</h4>
                <ul className="content-module-list data-source-list">
                    {zenodo_doi && (
                        <li>
                            <a href={`https://doi.org/${zenodo_doi}`}>
                                <Image
                                    alt="DOI Badge"
                                    src={`https://zenodo.org/badge/DOI/${zenodo_doi}.svg`}
                                />
                            </a>
                        </li>
                    )}
                    {github_repo.map((item) => (
                        <li key={item.url}>
                            <a href={item.url}>{item.name}</a>
                        </li>
                    ))}
                </ul>
            </section>
        )}
    </div>
);

FairData.propTypes = {
    zenodo_doi: PropTypes.string,
    github_repo: PropTypes.arrayOf(
        PropTypes.shape({
            url: PropTypes.string,
            name: PropTypes.string,
        })
    ),
    project_website: PropTypes.string,
    deposited_archive: PropTypes.arrayOf(
        PropTypes.shape({
            holder: PropTypes.string,
            url: PropTypes.string,
            title: PropTypes.string,
            doi: PropTypes.string,
        })
    ),
};

export default FairData;