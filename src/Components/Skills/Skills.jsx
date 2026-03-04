import React from 'react'

import skills from './Skills.module.css'
export default function Skills() {
  return (
    <>
      <div id="skills" className="page-content container py-5 mt-lg-0 mt-3 d-lg-flex d-block flex-column justify-content-center vh-100">
      <p className="title">MY SPECIALTY</p>
      <h2 className="heading">MY SKILLS</h2>
      <p className={`${skills.txt} quicksand-fon`}t>
        The Big Oxmox advised her not to do so, because there were thousands of bad Commas, 
        wild Question Marks and devious Semikoli, but the Little Blind Text didn’t listen. 
        She packed her seven versalia, put her initial into the belt and made herself on the way.
      </p>

      <div className="row">
        <div className="col-md-6">
          <h3 className={`mb-2 mt-4 ${skills.progressTitle} quicksand-font`}>Photoshop</h3>
          <div className="progress" style={{ overflow: 'visible', height: '10px', marginBottom: '30px' }}>
            <div 
              role="progressbar" 
              className={`progress-bar ${skills.progColor1}`}
              style={{ width: '75%', position: 'relative', overflow: 'visible' }}
              aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"
            >
              <span className={skills.progressDot}></span>
              <span className={`${skills.progressLabel} quicksand-font ${skills.progSpanColor1}`}>75%</span>
            </div>
          </div>

          <h3 className={`mb-2 mt-4 ${skills.progressTitle} quicksand-font`}>HTML5</h3>
          <div className="progress" style={{ overflow: 'visible', height: '10px', marginBottom: '30px' }}>
            <div 
              role="progressbar" 
              className="progress-bar bg-warning"
              style={{ width: '85%', position: 'relative', overflow: 'visible' }}
              aria-valuenow="85" aria-valuemin="0" aria-valuemax="100"
            >
              <span className={skills.progressDot}></span>
              <span className={`${skills.progressLabel} quicksand-font text-warning`}>85%</span>
            </div>
          </div>

          <h3 className={`mb-2 mt-4 ${skills.progressTitle} quicksand-font`}>WordPress</h3>
          <div className="progress" style={{ overflow: 'visible', height: '10px', marginBottom: '30px' }}>
            <div 
              role="progressbar" 
              className="progress-bar bg-success"
              style={{ width: '70%', position: 'relative', overflow: 'visible' }}
              aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"
            >
              <span className={skills.progressDot}></span>
              <span className={`${skills.progressLabel} quicksand-font text-success`}>70%</span>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <h3 className={`mb-2 mt-4 ${skills.progressTitle} quicksand-font`}>jQuery</h3>
          <div className="progress" style={{ overflow: 'visible', height: '10px', marginBottom: '30px' }}>
            <div 
              role="progressbar" 
              className="progress-bar bg-danger"
              style={{ width: '60%', position: 'relative', overflow: 'visible' }}
              aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"
            >
              <span className={skills.progressDot}></span>
              <span className={`${skills.progressLabel} quicksand-font text-danger`}>60%</span>
            </div>
          </div>

          <h3 className={`mb-2 mt-4 ${skills.progressTitle} quicksand-font`}>CSS3</h3>
          <div className="progress" style={{ overflow: 'visible', height: '10px', marginBottom: '30px' }}>
            <div 
              role="progressbar" 
              className={`progress-bar ${skills.progColor5}`}
              style={{ width: '90%', position: 'relative', overflow: 'visible' }}
              aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"
            >
              <span className={skills.progressDot}></span>
              <span className={`${skills.progressLabel} quicksand-font ${skills.progSpanColor5}`}>90%</span>
            </div>
          </div>

          <h3 className={`mb-2 mt-4 ${skills.progressTitle} quicksand-font`}>SEO</h3>
          <div className="progress" style={{ overflow: 'visible', height: '10px', marginBottom: '30px' }}>
            <div 
              role="progressbar" 
              className={`progress-bar ${skills.progColor6}`}
              style={{ width: '80%', position: 'relative', overflow: 'visible' }}
              aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"
            >
              <span className={skills.progressDot}></span>
              <span className={`${skills.progressLabel} quicksand-font ${skills.progSpanColor6}`}>80%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
