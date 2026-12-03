import React from "react";
import Breadcrumbs from "../structure/breadcrumbs";
import { Container, Row, Col, Badge } from "react-bootstrap";

const HeaderWithBreadcrumbs = ({
    breadcrumbs,
    title,
    date,
    readingTime,
    citation,
    authors,
    role,
    institution,
    children,
}) => {
    return (
        <Container className="page-heading">
            <Container fluid className="px-0">
                <Row className="mt-3">
                    <Col>
                        <Breadcrumbs breadcrumbs={breadcrumbs} />
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <h1>{title}</h1>
                    </Col>
                </Row>
                {date && (
                    <Row>
                        <Col>
                            <div className="page-meta">
                                <time dateTime={date}>{date}</time>
                            </div>
                        </Col>
                    </Row>
                )}
                {authors && (
                    <Row>
                        <Col>
                            <div className="page-authors">
                                {Array.isArray(authors) ? authors.join(", ") : authors}
                            </div>
                        </Col>
                    </Row>
                )}
                {citation && (
                    <Row>
                        <Col>
                            <div>
                                <p className="page-citation">Cite as: {citation}</p>
                            </div>
                        </Col>
                    </Row>
                )}
                {role && (
                    <Row>
                        <Col>
                            <Badge bg="dark" className="page-badge" as="span">
                                Role(s): {role}
                            </Badge>
                        </Col>
                    </Row>
                )}
                {institution && (
                    <Row>
                        <Col>
                            <Badge bg="dark" className="page-badge" as="span">
                                {institution}
                            </Badge>
                        </Col>
                    </Row>
                )}
                {readingTime && (
                    <Row>
                        <Col>
                            <div className="page-meta">{readingTime}</div>
                        </Col>
                    </Row>
                )}
                {children && (
                    <Row>
                        <Col>{children}</Col>
                    </Row>
                )}
            </Container>
        </Container>
    );
};

export default HeaderWithBreadcrumbs;
