import React from "react";
import { Link } from "react-router-dom";

const Funds = () => {
  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <Link to="/funds" className="btn btn-green">
          Add funds
        </Link>
        <Link to="/funds" className="btn btn-blue">
          Withdraw
        </Link>
      </div>

      <div className="table">
        <div className="data">
          <p>Available margin</p>
          <p className="imp colored">4,043.10</p>
        </div>
        <div className="data">
          <p>Used margin</p>
          <p className="imp">3,757.30</p>
        </div>
        <div className="data">
          <p>Available cash</p>
          <p className="imp">4,043.10</p>
        </div>
        <hr className="divider" />
        <div className="data">
          <p>Opening Balance</p>
          <p>4,043.10</p>
        </div>
        <div className="data">
          <p>Payin</p>
          <p>4064.00</p>
        </div>
      </div>
    </>
  );
};

export default Funds;
