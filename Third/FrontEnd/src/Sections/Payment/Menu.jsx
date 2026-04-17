import React, { useState } from 'react';
import styled from 'styled-components';

const Button = () => {
  const [selectedTab, setSelectedTab] = useState('UPI');

  return (
    <StyledWrapper>
      <div className="w-full h-full flex justify-center items-center mt-3">
        <div className="tab-container wfull">
          <input
            type="radio"
            name="tab"
            id="tab1"
            className="tab tab--1"
            checked={selectedTab === 'UPI'}
            onChange={() => setSelectedTab('UPI')}
          />
          <label className="tab_label" htmlFor="tab1">UPI</label>

          <input
            type="radio"
            name="tab"
            id="tab2"
            className="tab tab--2"
            checked={selectedTab === 'CARD'}
            onChange={() => setSelectedTab('CARD')}
          />
          <label className="tab_label" htmlFor="tab2">CARD</label>

          <input
            type="radio"
            name="tab"
            id="tab3"
            className="tab tab--3"
            checked={selectedTab === 'CASH'}
            onChange={() => setSelectedTab('CASH')}
          />
          <label className="tab_label" htmlFor="tab3">CASH ON DOOR</label>

          <div className="indicator" />
        </div>
      </div>

      {/* Dynamic Content Based on Selected Tab */}
      <div className="w-full flex justify-center mt-5">
        {selectedTab === 'UPI' && <p>Enter your UPI ID to continue.</p>}
        {selectedTab === 'CARD' && <p>Enter your Card details here.</p>}
        {selectedTab === 'CASH' && <p>Cash will be collected at your door.</p>}
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .tab-container {
    width: 65%;
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding: 2px;
    background-color: #dadadb;
    border-radius: 9px;
  }

  .indicator {
    content: "";
    width: 130px;
    height: 100%;
    background: #ffffff;
    position: absolute;
    top: 2px;
    left: 2px;
    z-index: 9;
    border: 0.5px solid rgba(0, 0, 0, 0.04);
    box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.12), 0px 3px 1px rgba(0, 0, 0, 0.04);
    border-radius: 7px;
    transition: all 0.2s ease-out;
  }

  .tab {
    width: 130px;
    height: 28px;
    position: absolute;
    z-index: 99;
    outline: none;
    opacity: 0;
  }

  .tab_label {
    width: 130px;
    height: 28px;
    position: relative;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    opacity: 0.6;
    cursor: pointer;
  }

  .tab--1:checked ~ .indicator {
    left: 2px;
  }

  .tab--2:checked ~ .indicator {
    left: calc(130px + 2px);
  }

  .tab--3:checked ~ .indicator {
    left: calc(130px * 2 + 2px);
  }
`;

export default Button;
