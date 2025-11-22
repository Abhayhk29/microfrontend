// mount function 
import React from 'react';
import ReactDom from 'react-dom'
import App from './App';

// if we  are in the development


const mount = (el) => {
    ReactDom.render(
        <App />,
        el
    )
}

// we are runnning through container

if(process.env.NODE_ENV === 'development'){
    const devRoot = document.querySelector('#_marketting-dev-root')
    if(devRoot){
        mount(devRoot)
    }
}

export {mount}

