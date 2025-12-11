import React from "react";
 import Styles from './Contact.module.css';

        function Contact(){
            return(
                <div className={Styles.maincontain}>
                    <div className={Styles.table}>
                         <div className={Styles.box}>
                            <p style={{padding:"20px",color:"black"}}><h3>My-ShOpE</h3><br/>
                            📍 Address:

                                      123, Main Street<br/>
                               Kochi, Kerala, India – 682001<br/>
                                   📞 Phone: +91 9876543210<br/>
                                   📧 Email: info@mystore.com<br/>
                                   🌐 Website: www.mystore.com<br/>
                                   ⏰ Working Hours: Mon–Sat, 9:00 AM – 6:00 PM<br/>
                                   🛠 Support Email: support@mystore.com<br/>
                                   📘 Facebook: facebook.com/mystore<br/>
                                   📸 Instagram: instagram.com/mystore<br/>
                                   ☎ Customer Care: +91 9123456780</p>
                        </div>
                        <div className={Styles.card}>
                            <h1 style={{color:"black",marginTop:"6px",marginLeft:"180px"}}>Contact</h1>
                            <input type="text" placeholder="user name..." className={Styles.card1}/><br/>
                             <input type="text" placeholder="password..." className={Styles.card1}/><br/>
                            <input type="text" placeholder="your message..." className={Styles.card1}/><br/>
                             <button className={Styles.btn}><b>Done</b></button>


                        </div> 
                    </div>
                 </div>
            )
        } export default Contact