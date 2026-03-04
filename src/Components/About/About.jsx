import React from 'react'

import about from './About.module.css'

export default function About() {
  return (
   <>
      <div className=" page-content container py-5 mt-lg-0 mt-3 d-lg-flex d-block flex-column justify-content-center vh-100">
        <p className='title'>ABOUT US</p>
        <h2 className='heading'>WHO AM I?</h2>
        <p className= {`${about.txt} quicksand-font`} > <strong>Hi Im Jackson Ford</strong> On her way she met a copy. The copy warned the Little Blind Text, that where it came from it would have been rewritten a thousand times and everything that was left from its origin would be the word (and) and the Little Blind Text should turn around and return to its own, safe country.</p>
        <p className={`${about.txt} quicksand-font`}>Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar.</p>
        <div className="row">
          <div className="col-md-3">
            <div className={`${about.services} ${about.color1}`}>
              <span className={`${about.icon1}`}>
                <i className='fa-regular fa-lightbulb'></i>
              </span>
              <h3 className='quicksand-font'>Graphic Design</h3>
            </div>
          </div>
          <div className="col-md-3">
            <div className={`${about.services} ${about.color2}`}>
              <span className={`${about.icon2}`}>
                <i class="fa-solid fa-earth-africa"></i>
              </span>
              <h3 className='quicksand-font'>Web Design</h3>
            </div>
          </div>
          <div className="col-md-3">
            <div className={`${about.services} ${about.color3}`}>
              <span className={`${about.icon3}`}>
                <i className='fa-solid fa-database'></i>
              </span>
              <h3 className='quicksand-font'>Software</h3>
            </div>
          </div>
          <div className="col-md-3">
            <div className={`${about.services} ${about.color4}`}>
              <span className={`${about.icon4}`}>
                <i className='fa-solid fa-mobile-screen-button '></i>
              </span>
              <h3 className='quicksand-font'>Application</h3>
            </div>
          </div>
        </div>
      </div>
   </>
  )
}
