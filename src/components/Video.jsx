import React from 'react'
import video from '../../public/video.mp4'

const Video = () => {
  return (
    <div className='my-7 w-full'>
        <video className='w-full' src={video} autoPlay muted playsInline loop></video>
    </div>
  )
}

export default Video