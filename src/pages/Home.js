
import React from 'react';
 import Styles from './Home.module.css';
  import Offer from './Offer';


   const Box = [ 
    { 
      image : "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQX4mDqwLuIX_NFtln8KKIlsLvBb7GxkxvhIbKL3bzb_1NSXGfSoT_gdXQs8rX5zqp9oaidFNJHJVjO2kS43_CvDL5RNZnhMy3094akZOjdvHmOYQm3-f8Aua4" 
    }, 
    { 
      image : "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRIv27k45qWM55OTVsFi7QwLwaVZHpxDill3cocxDdz9RNuYdlKxG3tDBHzTK01s-8jB41e2jRbAFuqVlaN9srF5xrRmruXLkLITp-KSdQ3" 
    },
    {
       image : "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT4mCpHYTVfCK8WbSXqewxFUVEsmaHk63Bkwz3WElyjQEFYDbx6Q6ode1_kPiN6Xpz6p5Nj6n2FgyEJjxIZU-YGPcAzRtWzLRRzMa7ygMRQ8DHlJEYG10pa" 
    },
    {
       image : "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRQI4yviKokHQw6PIj7fK9_ap4Uwmu6K1Fsph7ncklMbHYI2Q8te9XtcWZevcdHJZTlqsHvZ1WyBpiUfxA3xTJQMFpr_mtRGZxx0YEBkBuuHYJZes8AmqfR" 
    }, 
    {
       image : "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSV6kHgS8WJaiEuTKbxJhwZHST2hzPPj2CJ8TahxYJwf4Xtih7otxe5X_HtomFLKv9DGbVkAKpuEFXbMVf7sGXdOovk9HyC2DPtxQpU0g0UapPqO3sPAcbjXw" 
    }, 
    { 
      image : "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS-VnekfbmbrQoycJT1BPKqPGLDrE0QS_9D_9nxsdH-FBs6QJmxCsP41eBu9MOeXryge8oLv_SA3siz12vjKwIfmnN6G96uwBVgCkEMPGs"
    },
    { 
      image : "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTaKka4UneFXW8oR6V2Rw8FgAQf380r4ZUgfYcCnNkhopKzC4ir3I2XSjx9nHQrMIpSyziYMzTL9CPCrzcjKWjC7lrJQhLigpI5rurSNidU" 
    }, 
    {
       image : "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSd8WTVZwVAU8Ixyhgk24EdqQx8G_hBeLc_yi7lnyGXjcP1kodJCEWxBN-nAgErXkGD7h8algg--3__SAQ_2R_anA3wkk9Pz8a_Qg9OCTRbddm28thxRQSG"
    },
    { image : "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS96gnKl6hOFpykWd-Ypc_q1BoJajkqVRqn7yH10UkiOb7sqxL1mlknSrT3510ad5-a-hB0_QCfV1mJpWujTU-A-085gMWL3oPJIAiXWvox4tmSD-3dwncHjg" 

    },
    { 
      image :"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRVnz_6MnQ8YD_tvosncYCFQGa33bZ6h6dNWtAKWprBgtcasutLp5dQtc4k_gH5x6BOZk76U88Qzi-YB8lvRO-py7hqamrJnRb__QlP-zIf91Mbx5AvhsATSA" 
    },
    { 
      image : "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRLNJ3HaqplMcu7m3Jdc6hMfvPC66AHvV8AYlJkj1mjG1zFp1DIse6dJ46gjFgA5GM07tdMZKFjeDIoFGzyWjvoKnXXeAmVywATvCFtKB0" 
    },
    {
       image :"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS6Nh_HjzQ0XKakL_K-OYuKkq0dSXY-DDkLaDrnwsOTtqvfyKH28tLViiYUQaK9NqP8ZNfHFP5kFrbNaepLYtQiV-eVyylidlwwmT2ftA" 
    },
   ] ;
   
   
          function Home() {
               return ( 
                 <div> 
                   <Offer/> 
                   <div className={Styles.container}> 
                    <div className={Styles.box}>
                       {Box.map((Box,index)=>(
                       <div className={Styles.card} key={index}>
                         <img src={Box.image} alt={Box.title} 
                         style={{width :"200px",height:"200px",borderRadius:"10px"}}/> 
                         </div> ))} 
                            </div> 
                                </div> 
                                  </div> 
                         ) 
                        } export default Home;