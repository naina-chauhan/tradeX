import React, { useState } from "react";

const Funds = () => {
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState("");

  const handleAddFunds = () => {
    setShowAddFunds(true);
    setShowWithdraw(false);
  };

  const handleWithdraw = () => {
    setShowWithdraw(true);
    setShowAddFunds(false);
  };

  const handleSubmitFunds = () => {
    if (amount && parseFloat(amount) > 0) {
      alert(`Successfully added ₹${amount} to your account!`);
      setShowAddFunds(false);
      setAmount("");
    } else {
      alert("Please enter a valid amount");
    }
  };

  const handleSubmitWithdraw = () => {
    if (amount && parseFloat(amount) > 0) {
      alert(`Withdrawal request for ₹${amount} submitted successfully!`);
      setShowWithdraw(false);
      setAmount("");
    } else {
      alert("Please enter a valid amount");
    }
  };

  const handleOpenAccount = () => {
    alert("Commodity account opening form will be available soon!");
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <button className="btn btn-green" onClick={handleAddFunds}>Add funds</button>
        <button className="btn btn-blue" onClick={handleWithdraw}>Withdraw</button>
      </div>

      {showAddFunds && (
        <div style={{ 
          background: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          marginTop: '20px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>Add Funds</h3>
          <input 
            type="number" 
            placeholder="Enter amount" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '10px',
              marginBottom: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px'
            }}
          />
          <button className="btn btn-green" onClick={handleSubmitFunds}>Confirm Add Funds</button>
          <button className="btn btn-grey" onClick={() => setShowAddFunds(false)} style={{ marginLeft: '10px' }}>Cancel</button>
        </div>
      )}

      {showWithdraw && (
        <div style={{ 
          background: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          marginTop: '20px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>Withdraw Funds</h3>
          <input 
            type="number" 
            placeholder="Enter amount" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '10px',
              marginBottom: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px'
            }}
          />
          <button className="btn btn-blue" onClick={handleSubmitWithdraw}>Confirm Withdrawal</button>
          <button className="btn btn-grey" onClick={() => setShowWithdraw(false)} style={{ marginLeft: '10px' }}>Cancel</button>
        </div>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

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
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>4,043.10</p>
            </div>
            <div className="data">
              <p>Opening Balance</p>
              <p>3736.40</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>4064.00</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <button className="btn btn-blue" onClick={handleOpenAccount}>Open Account</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
