import { Carousel } from 'bootstrap/dist/js/bootstrap.bundle.min';
import React, { useEffect } from 'react';
import home from './Home.module.css'


export default function Home() {

  useEffect(() => {
    const carouselElement = document.querySelector('#carouselExampleFade');

    const carousel = new Carousel(carouselElement, {
      interval: 3000,
      ride: 'carousel',
      pause: false
    });
    carousel.cycle();

  }, []);
  
  return (
    <>
      <div id="carouselExampleFade" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className={`carousel-item active ${home.bg1}`} style={{height:'100vh' , backgroundSize: 'cover' , backgroundPosition: 'center'}}>
            <div className={`h-100 d-flex flex-column justify-content-center ${home.heroSection} slider1`}>
              <div className={`page-content ${home.txt} container text-center text-md-start`}>
                <h1 className="playfair-font text-lg-start text-center fw-bold">Hi! <br/>Im Jackson</h1>
                <p className="text-lg-start text-center">100% html5 bootstrap templates Made <br/> By <a href="https://colorlib.com/">Colorlib.com</a></p>
                <button className={`${home.txtBtn} btn btn-transparent px-3 py-2`}>DOWNLOAD CV <i className="fa-solid fa-download"></i></button>
              </div>
            </div>
          </div>
          <div className={`carousel-item ${home.bg2}`} style={{height:'100vh' , backgroundSize: 'cover' , backgroundPosition: 'center'}}>
            <div className={`h-100 d-flex flex-column justify-content-center ${home.heroSection} slider2`}>
              <div className={`page-content ${home.txt} container text-center text-md-start`}>
                <h1 className="playfair-font text-lg-start text-center fw-bold">I am <br/>a Designer</h1>
                <p className="text-lg-start text-center">100% html5 bootstrap templates Made <br/> By <a href="https://colorlib.com/">Colorlib.com</a></p>
                <button className={`${home.txtBtn} btn btn-transparent px-3 py-2`}>VIEW PORTFOLIO <i className="fa-solid fa-briefcase"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
