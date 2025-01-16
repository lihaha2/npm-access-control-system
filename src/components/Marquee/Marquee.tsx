import type { ReactNode } from 'react'
import './marquee.css'

const Marquee = ({ children }: { children?: ReactNode }) => {
  return (
    // @ts-ignore
    <marquee className='content_marquee' scrolldelay='1'>
      {children ||
        `0xr245...m421 Signed Up for Whitelist 0xr245...m421 Signed Up for Whitelist 0xr245...m421
      Signed Up for Whitelist 0xr245...m421 Signed Up for Whitelist 0xr245...m421 Signed Up for
      Whitelist 0xr245...m421 Signed Up for Whitelist 0xr245...m421 Signed Up for Whitelist`}
      {/* @ts-ignore */}
    </marquee>
  )
}

export default Marquee
