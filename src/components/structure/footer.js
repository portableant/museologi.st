import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link, useStaticQuery, graphql } from "gatsby";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebook,
    faGithub,
    faXTwitter,
    faInstagram,
    faLinkedin,
    faGoogle,
} from "@fortawesome/free-brands-svg-icons";

// Import SVGs as static assets
import orcidIconSrc from "../../images/orcid.svg";
import sketchfabIconSrc from "../../images/sketchfab-logo-white.svg";

import * as containerStyles from "../../styles/footer-style.module.css";

const classes = `mt-auto ${containerStyles.footer}`;

const iconMap = {
    facebook: faFacebook,
    instagram: faInstagram,
    twitter: faXTwitter,
    github: faGithub,
    linkedin: faLinkedin,
    google: faGoogle,
};

const renderIcon = (name) => {
    if (name === 'orcid') {
        return (
            <img 
                src={orcidIconSrc}
                className="svg-inline--fa"
                style={{ height: 20, width: 20 }}
                alt="ORCID"
                aria-hidden="true"
            />
        );
    }
    if (name === 'sketchfab') {
        return (
            <img 
                src={sketchfabIconSrc}
                className="svg-inline--fa"
                style={{ height: 20, width: 20 }}
                alt="Sketchfab"
                aria-hidden="true"
            />
        );
    }
    if (iconMap[name]) {
        return (
            <FontAwesomeIcon 
                icon={iconMap[name]} 
                className="svg-inline--fa"
                aria-hidden="true"
            />
        );
    }
    return null;
};

const Footer = ({ aboutLinks = [] }) => {
    const data = useStaticQuery(graphql`
        query FooterQuery {
            site {
                siteMetadata {
                    socialLinks {
                        name
                        url
                        label
                    }
                }
            }
        }
    `);

    const { socialLinks } = data.site.siteMetadata;
    const currentYear = new Date().getFullYear();

    return (
        <footer className={classes}>
            <Container>
                <div className="footer-hero">
                    <p className="footer-kicker">Digital heritage, made tangible</p>
                    <h2>Museums are places to ask better questions.</h2>
                </div>
                <Row className="g-5 footer-columns">
                    <Col lg={5}>
                        <h3>Daniel Pett</h3>
                        <p className="footer-summary">
                            Archaeologist and technologist working across collections,
                            research, 3D documentation and open digital infrastructure.
                        </p>
                    </Col>
                    <Col lg={3} md={6}>
                        <p className="footer-column-label">Explore</p>
                        {aboutLinks.length > 0 && (
                            <ul className="footer-nav">
                                {aboutLinks.map((link) => (
                                    <li key={link.id}>
                                        <Link to={link.link}>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Col>
                    <Col lg={4} md={6}>
                        <p className="footer-column-label">Connect</p>
                        <div className="footer-socials">
                        {socialLinks.map(({ name, url, label }, idx) => (
                            <a 
                                key={`${name}-${idx}`}
                                href={url}
                                className="social-link"
                                aria-label={label}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                {renderIcon(name)}
                            </a>
                        ))}
                        </div>
                        <div className="footer-licensing">
                            <span>Content shared under open licences:</span>
                            <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC-BY 4.0</a>
                            <span aria-hidden="true">·</span>
                            <a href="https://opensource.org/licenses/MIT" rel="noopener noreferrer" target="_blank">MIT</a>
                        </div>
                    </Col>
                </Row>
                <div className="footer-rule" />
                <div className="footer-signoff">
                    <span>Museologi.st</span>
                    <span>&copy; {currentYear} Daniel Pett</span>
                </div>
            </Container>
        </footer>
    );
};

Footer.propTypes = {
    aboutLinks: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            name: PropTypes.string.isRequired,
            link: PropTypes.string.isRequired,
        })
    ),
};

export default Footer;