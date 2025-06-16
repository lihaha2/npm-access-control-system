import { useEffect, useState, type ReactNode } from 'react'
import { getLastWaitlist } from '../../constants/api'
import { accessControlTexts } from '../../texts'
import './marquee.css'

const Marquee = ({ children, projectId }: { children?: ReactNode; projectId: number }) => {
  const [waitList, setWaitlist] = useState<string[]>([])

  useEffect(() => {
    ;(async () => {
      const res = await getLastWaitlist({ project_id: projectId })
      const formattedRes = res.map(
        ({ address }) => `${address} ${accessControlTexts.marquee}\xa0\xa0\xa0\xa0`
      )
      const duplicateArr = Array(100).fill(formattedRes).flat()
      setWaitlist(duplicateArr)
    })()
  }, [projectId])

  return (
    // @ts-ignore
    <marquee
      className='AccessControlModal_content_marquee'
      scrolldelay='30'
      scrollamount='1'
      truespeed
    >
      {children || waitList.length ? waitList : ' '}
      {/* @ts-ignore */}
    </marquee>
  )
}

export default Marquee
