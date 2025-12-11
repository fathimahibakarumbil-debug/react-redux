import React from 'react';
import Styles from './Offer.module.css'

        const offers = [
            {
                title: "50% off",
                description: "Where confidence meets timeless fragrance",
                image : "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTd-vj53Dn1wsTSKp2wXmDn4vasXhQ2e2IXFal-_WzBrWm26IQ0-Zdp92HqDwUE5Eu-iGmqrhgkTjMQQVbGjlg0yvMWL2Q8moSeALdleMAjR1yQKTDjbP0Q"
            },
            {
                title: "50% off",
                description: "Where confidence meets timeless fragrance",
                image :"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQsh77cAUVJZCLLvBNQwgSo8hp0H3liVlE3JRf_iYD7QAbEUhwHdcyj0XmTzEke8gSU045JXYhSaBM84auTITH7q0l1-9eLkMpBhGVy605B"
            },
            {
                title: "50% off",
                description: "Where confidence meets timeless fragrance",
                image :"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTfc6NPDxbNBIg7W1SahKz_h7WoEJGmYknZcG3YEM4jwRcowvduywzAs70-yWdIs6XBZJsJqpgt_W5KfwxF2cgqQYt43Kz1MOcfdCqhSBTp"
            },
        ];

        function Offer(){
            return(
            <div className={Styles.container}>
               <h2><b>Special offers</b></h2>
                  <div className={Styles.offers}>
                    {offers.map((offer,index)=>(
                        <div className={Styles.card} key={index}>
                            <img
                            src={offer.image}
                            alt={offer.title}
                            style={{width :"200px",height:"200px",borderRadius:"10px"}}/> 
                           <h3>{offer.title}</h3>
                           <p>{offer.description}</p>
                           <button className={Styles.btn}>Show more</button>
                           </div>
                    ))}
                  </div>
            </div>
            );
        } export default Offer