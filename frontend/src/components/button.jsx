import React from 'react';

export default function Button({type= 'button', onClick, text, style}) {
    return(
        <button type={type} onClick={onClick} style={style=style || localStyle.authBtn}>
            {text}
        </button>
    )
}
const localStyle={
    authBtn:{
        backgroundColor: '#7c3aed',
        border: 'none',
        borderRadius: '4px',
        color: '#4c2121',
        padding: '6px 12px',
        cursor: 'pointer',
        fontWeight: '20px',
    }
}