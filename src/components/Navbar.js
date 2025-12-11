import React from 'react';
import Styles from './Navbar.module.css' ;
import { NavLink } from 'react-router-dom';


   function Navbar(){
        return(
            <nav className={Styles.navbar}>
                <div className= {Styles.logo}><h1><b><i>ShOpE</i></b></h1></div>
                <input type='text' placeholder='search' className={Styles.search}/>

                    <button className={Styles.btn1}><NavLink to = "/"
                    style={({isActive})=>({
                        color : isActive? "gray":"black",
                        textDecoration: "none", 
                        margin : "8px",
                    })}><h4><b>Home</b></h4></NavLink></button>


                    <button className={Styles.btn1}><NavLink to = "/products"
                    style={({isActive})=>({
                        color : isActive? "gray":"black",
                        textDecoration: "none", 
                        margin : "8px",
                    })}><h4><b>Products</b></h4></NavLink></button>


                    <button className={Styles.btn1}><NavLink to = "/about"
                    style={({isActive})=>({
                        color : isActive? "gray":"black",
                        textDecoration: "none", 
                        margin : "8px",
                    })}><h4><b>About</b></h4></NavLink></button>


                    <button className={Styles.btn1}><NavLink to = "/contact"
                    style={({isActive})=>({
                        color : isActive? "gray":"black",
                        textDecoration: "none", 
                        margin : "8px",
                    })}><h4><b>Contact</b></h4></NavLink></button>


                    <button className={Styles.btn1}><NavLink to = "/cart"
                    style={({isActive})=>({
                        color : isActive? "gray":"black",
                        textDecoration: "none", 
                        margin : "8px",
                    })}><h4><b>Cart</b></h4></NavLink></button>


                    <button className={Styles.btn1}><NavLink to = "/login"
                    style={({isActive})=>({
                        color : isActive? "gray":"black",
                        textDecoration: "none", 
                        margin : "8px",
                    })}><h4><b>Login</b></h4></NavLink></button>

         </nav>

           )
    } export default Navbar