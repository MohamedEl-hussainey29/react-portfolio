import React from 'react'
import { Link } from 'react-router-dom'

import notFound from './NotFound.module.css'

export default function NotFound() {
  return (
    <>
      <div class={notFound.errorContainer}>
        <div class={notFound.errorContent}>
          <h1>404</h1>
          <p>Oops! The page you're looking for doesn't exist.</p>
          <button className='btn btn-primary'>
            <Link className='text-decoration-none text-white' to={'/home'}>Go to Home page</Link>
          </button>
        </div>
      </div>
    </>
  )
}
