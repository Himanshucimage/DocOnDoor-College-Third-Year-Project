import React from 'react';
import styled from 'styled-components';

const Text_move = () => {
  return (
    <StyledWrapper>
    
      <button className="button" data-text="Awesome">
        <span className="actual-text">&nbsp;DocOnDoor&nbsp;</span>
        <span aria-hidden="true" className="hover-text">&nbsp;DocOnDoor&nbsp;</span>
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  /* === removing default button style ===*/
  .button {
    margin: 0;
    height: auto;
    background: transparent;
    padding: 0;
    border: none;
  }

  /* button styling */
  .button {
   --border-right: 6px;
    --text-stroke-color: rgba(201, 187, 187, 0.6);
    --animation-color: #8806df;
    --fs-size: 5em;
    letter-spacing: 10px;
    text-decoration: none;
    font-size: var(--fs-size);
    font-family: ui-sans-serif;
    position: relative;
    /* text-transform: uppercase; */
    color: black;
    -webkit-text-stroke: 1px var(--text-stroke-color);
  }
  /* this is the text, when you hover on button */
  .hover-text {
    position: absolute;
    box-sizing: border-box;
    content: attr(data-text);
    color: var(--animation-color);
    width: 0%;
    inset: 0;
    border-right: var(--border-right) solid var(--animation-color);
    overflow: hidden;
    transition: 0.5s;
    -webkit-text-stroke: 1px var(--animation-color);
  }
  /* hover */
  .button:hover .hover-text {
    width: 100%;
    filter: drop-shadow(0 0 23px var(--animation-color))
  }`;

export default Text_move;
