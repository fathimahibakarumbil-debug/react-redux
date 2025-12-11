
import React from 'react';
import Styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={Styles.footer}>
      <div className={Styles.box}>

        <div className={Styles.box1}>
          <h2>ABOUT</h2>
          <h4>Contact us</h4>
          <h4>About us</h4>
          <h4>Careers</h4>
          <h4>MY-Shope</h4>
          <h4>Press</h4>
          <h4>Corporate information</h4>
        </div>

        <div className={Styles.box2}>
          <h2>GROUP COMPANIES</h2>
          <h4>Myntra</h4>
          <h4>Cleartrip</h4>
          <h4>Shopsy</h4>
        </div>

        <div className={Styles.box3}>
          <h2>HELP</h2>
          <h4>Payments</h4>
          <h4>Shipping</h4>
          <h4>Cancellation & Return</h4>
          <h4>FAQ</h4>
        </div>

        <div className={Styles.box4}>
          <h2>CONSUMER POLICY</h2>
          <h4>Cancellation & Return</h4>
          <h4>Terms of Use</h4>
          <h4>Security</h4>
          <h4>Privacy</h4>
          <h4>EPR Compliance</h4>
        </div>

        <div className={Styles.box5}>
          <h2>MAIL US:</h2>
          <h4>MY-Shope Internet Private Limited</h4>
          <h4>Building Alyssa</h4>
          <h4>Begonia & Clove</h4>
          <h4>Embassy Tech Village</h4>
          <h4>Outer Ring Road</h4>
          <h4>Devarabeesanahalli Village</h4>
          <h4>Bengaluru, 560103</h4>
          <h4>Karnataka, India</h4>
        </div>

      </div>
    </footer>
  );
}

export default Footer
