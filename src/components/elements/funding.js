import React from "react"
import PropTypes from "prop-types"

const Funding = ({ funders = [], grant_amount = "", grant_number = "" }) => {
    if ((!funders || !funders.length) && !grant_amount && !grant_number) return null

    return (
        <section className="content-module">
            <h4 className="content-module-title">Funding</h4>
            <dl className="content-module-grid">
                {funders && funders.map((item) => (
                    <div key={item}>
                        <dt>Funder</dt>
                        <dd>{item}</dd>
                    </div>
                ))}
                {grant_amount && (
                    <div>
                        <dt>Grant amount</dt>
                        <dd>{grant_amount}</dd>
                    </div>
                )}
                {grant_number && (
                    <div>
                        <dt>Grant number</dt>
                        <dd>{grant_number}</dd>
                    </div>
                )}
            </dl>
        </section>
    )
}

Funding.propTypes = {
    funders: PropTypes.arrayOf(PropTypes.string),
    grant_amount: PropTypes.string,
    grant_number: PropTypes.string,
}

export default Funding