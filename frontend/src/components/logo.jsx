import React from 'react';

export default function Logo({onNavigate}){
    const handleLogoClick=(e)=>{
        e.preventDefault();

        onNavigate('home')
    };

    return(
        <a
            href='/'
            onClick={handleLogoClick}
            style={logoStyles.link}
            title='Return to App Dashboard'>
                <img
                    src='../assets/logo.png'
                    alt='Lionera Logo'
                    style={logoStyles.image}></img>
        </a>
    )
};

const logoStyles={
    link:{
        display:'inline-flex',
        alignItems:'center',
        textDecoration:'none',
        cursor:'pointer'
    },
    image:{
        height:'40px',
        width:'auto',
        objectFit:'contain'
    }
}