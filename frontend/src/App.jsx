import React from 'react';
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';

import Signup from './pages/signup';
import Login from './pages/login';
import Home from './pages/home';
import Cart from './pages/cart';
import ProductComments from './pages/comment';
import OrderHistory from './pages/orderHistory';
import ProductDetails from './pages/productDetails';

export default function App(){
    return(
        <Router>
            <div style={globalResetStyle}> 
                <Routes>
                    <Route path='/' element={<Navigate to='/login' replace/>}></Route>
                    <Route path='/login' element={<Login />}></Route>
                    <Route path='/signup' element={<Signup />}></Route>
                    <Route path='/home' element={<Home />}></Route>
                    <Route path='/cart' element={<Cart />}></Route>
                    <Route path='/adminTab' element={<Home/>}></Route>
                    <Route path='/comment' element={<ProductComments />}></Route>
                    <Route path='/orderHistory' element={<OrderHistory />}></Route>
                    <Route path='/productDetails' element={<ProductDetails />}></Route>
                </Routes>
            </div>
        </Router>
    );
}

const globalResetStyle ={
    margin: 0,
    padding: 0,
    boxSizing: 'border-box',
    backgroundColor: '#654e8a',
    minHeight:'100vh'
}