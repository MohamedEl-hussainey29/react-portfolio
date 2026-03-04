import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';

import work from './Work.module.css'

export default function Work() {

  let [isVisible , setIsVisible] = useState(false)

  let showWork = ()=>{
    setIsVisible(!isVisible)
  }

  return (
    <>
      <div id="work" className="page-content container py-5 mt-lg-0 mt-3">
        <p className="title">My Work</p>
        <h2 className="heading">Recent Work</h2>
        <ul className="mb-3 nav nav-tabs quicksand-font " id="controlled-tab-example">
          <li className="nav-item" role="presentation">
            <button id="controlled-tab-example-tab-graphic" className="nav-link">Graphic Design</button>
          </li>
          <li className="nav-item" role="presentation">
            <button id="controlled-tab-example-tab-apps" className="nav-link">Apps</button>
          </li>
          <li className="nav-item" role="presentation">
            <button id="controlled-tab-example-tab-software" className="nav-link">Software </button>
          </li>
        </ul>
        <div className="work-content">
          <div className="row">
            <div className="col-md-6">
              <div className={`${work.item} ${work.img1}`}>
                <div className={`${work.overlay} pt-4`}>
                  <div className={work.overlayContent}>
                    <h3 className='quicksand-font'>
                      <a href="#">Work 02</a>
                    </h3>
                    <span>Animation</span>
                    <p className={work.icons}>
                      <span>
                        <a href="#">
                        <i className='fa-solid fa-share-nodes'></i>
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-eye'></i> 100
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-heart'></i> 49
                        </a>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className={`${work.item} ${work.img2}`}>
                <div className={`${work.overlay} pt-4`}>
                  <div className={work.overlayContent}>
                    <h3>
                      <a href="#">Work 02</a>
                    </h3>
                    <span>Animation</span>
                    <p className={work.icons}>
                      <span>
                        <a href="#">
                        <i className='fa-solid fa-share-nodes'></i>
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-eye'></i> 100
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-heart'></i> 49
                        </a>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className={`${work.item} ${work.img3}`}>
                <div className={`${work.overlay} pt-4`}>
                  <div className={work.overlayContent}>
                    <h3>
                      <a href="#">Work 02</a>
                    </h3>
                    <span>Animation</span>
                    <p className={work.icons}>
                      <span>
                        <a href="#">
                        <i className='fa-solid fa-share-nodes'></i>
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-eye'></i> 100
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-heart'></i> 49
                        </a>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className={`${work.item} ${work.img4}`}>
                <div className={`${work.overlay} pt-4`}>
                  <div className={work.overlayContent}>
                    <h3>
                      <a href="#">Work 02</a>
                    </h3>
                    <span>Animation</span>
                    <p className={work.icons}>
                      <span>
                        <a href="#">
                        <i className='fa-solid fa-share-nodes'></i>
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-eye'></i> 100
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-heart'></i> 49
                        </a>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {isVisible && (
              <>
            <div className="col-md-6">
              <div className={`${work.item} ${work.img5}`}>
                <div className={`${work.overlay} pt-4`}>
                  <div className={work.overlayContent}>
                    <h3>
                      <a href="#">Work 02</a>
                    </h3>
                    <span>Animation</span>
                    <p className={work.icons}>
                      <span>
                        <a href="#">
                        <i className='fa-solid fa-share-nodes'></i>
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-eye'></i> 100
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-heart'></i> 49
                        </a>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className={`${work.item} ${work.img6}`}>
                <div className={`${work.overlay} pt-4`}>
                  <div className={work.overlayContent}>
                    <h3>
                      <a href="#">Work 02</a>
                    </h3>
                    <span>Animation</span>
                    <p className={work.icons}>
                      <span>
                        <a href="#">
                        <i className='fa-solid fa-share-nodes'></i>
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-eye'></i> 100
                        </a>
                      </span>
                      <span>
                        <a href="#">
                        <i className='fa-regular fa-heart'></i> 49
                        </a>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            </>
            )}
          </div>
        </div>
        <button className='btn btn-primary' onClick={showWork} style={{display: `${isVisible? 'none': 'block'}`}}>Show More</button>
      </div>
    </>
  )
}
