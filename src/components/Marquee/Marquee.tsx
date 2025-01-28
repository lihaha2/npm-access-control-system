import { useEffect, useState, type ReactNode } from 'react'
import { getLastWaitlist } from '../../constants/api'
import './marquee.css'

const Marquee = ({ children, projectId }: { children?: ReactNode; projectId: number }) => {
  const [waitList, setWaitlist] = useState<string[]>([])

  useEffect(() => {
    ;(async () => {
      const res = await getLastWaitlist({ project_id: projectId })
      const formattedRes = res.map(
        ({ address }) => `${address} Signed Up for Whitelist\xa0\xa0\xa0\xa0`
      )
      const duplicateArr = Array(100).fill(formattedRes).flat()
      setWaitlist(duplicateArr)
    })()
  }, [projectId])

  return (
    // @ts-ignore
    <marquee className='AccessControlModal_content_marquee' scrolldelay='1'>
      {children || waitList.length
        ? waitList
        : `0xr245...m421 Signed Up for Whitelist\xa0\xa0\xa0\xa00xr245...m421 Signed Up for Whitelist\xa0\xa0\xa0\xa00xr245...m421
      Signed Up for Whitelist\xa0\xa0\xa0\xa00xr245...m421 Signed Up for Whitelist\xa0\xa0\xa0\xa00xr245...m421 Signed Up for
      Whitelist\xa0\xa0\xa0\xa00xr245...m421 Signed Up for Whitelist\xa0\xa0\xa0\xa00xr245...m421 Signed Up for Whitelist`}
      {/* @ts-ignore */}
    </marquee>
  )
}

export default Marquee
