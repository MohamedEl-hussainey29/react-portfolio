import React from 'react'

import exp from './Exp.module.css'

export default function Exp() {
  return (
    <>
  <div className="page-content container">
        <div className="py-5">
          <p class="title">EXPERIENCE</p>
          <h2 class="heading">WORK EXPERIENCE</h2>
            <ul className={`${exp.cbp_tmtimeline}`}>
                <li>
                    <div className={`${exp.cbp_tmicon} bg-primary`}><i className="fa-solid fa-pencil text-white"></i></div>
                    <div className={`${exp.cbp_tmlabel}`}>
                        <h2 className='quicksand-font'><a href="#">Full Stack Developer</a> <span>2017-2018</span></h2>
                        <p className='quicksand-font'>Tolerably earnestly middleton extremely distrusts she boy now not. Add and offered prepare how cordial two promise. Greatly who affixed suppose but enquire compact prepare all put. Added forth chief trees but rooms think may.</p>
                    </div>
                </li>
                <li>
                    <div className={`${exp.cbp_tmicon} bg-danger`}><i class="fa-solid fa-pencil"></i></div>
                    <div className={`${exp.cbp_tmlabel}`}>
                        <h2 className='quicksand-font'><a href="#">Front End Developer at Google Company</a> <span>2017-2018</span></h2>
                        <p className='quicksand-font'>Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar.</p>
                    </div>
                </li>
                <li>
                    <div className={`${exp.cbp_tmicon} bg-warning`}><i class="fa-solid fa-pencil"></i></div>
                    <div className={`${exp.cbp_tmlabel}`}>
                        <h2 className='quicksand-font'><a href="#">System Analyst</a> <span>2017-2018</span></h2>
                            <p className='quicksand-font'>Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar.</p>
       					
                    </div>
                </li>
                <li>
                    <div className={`${exp.cbp_tmicon} bg-white`}><i className="zmdi zmdi-account"></i></div>
                </li>
            </ul>  
        </div>
</div>
    </>
  )
}
