import React from "react";
import { Link } from "gatsby";
import PropTypes from "prop-types";
import { Container, Nav, Navbar } from "react-bootstrap";

const NavBar = ({ siteTitle = "", menuLinks = [] }) => (
    <header className="site-header">
        <Navbar collapseOnSelect expand="lg" fixed="top" variant="dark" className="site-navbar">
            <Container>
                <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
                    <span className="brand-mark" aria-hidden="true">M</span>
                    <span>Daniel Pett <span className="brand-dot">/</span> {siteTitle}</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="primary-navigation" />
                <Navbar.Collapse id="primary-navigation">
                    <Nav className="ms-auto align-items-lg-center" aria-label="Site navigation">
                        {Array.isArray(menuLinks) &&
                            menuLinks.map(({ id, link, name }) => (
                                <Nav.Link as={Link} to={link} activeClassName="active" key={id}>
                                    {name}
                                </Nav.Link>
                            ))}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </header>
);

NavBar.propTypes = {
    siteTitle: PropTypes.string,
    menuLinks: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            link: PropTypes.string.isRequired,
            name: PropTypes.string.isRequired,
        })
    ),
};

export default NavBar;