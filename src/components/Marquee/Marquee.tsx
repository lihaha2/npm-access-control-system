import { useEffect, useState, type ReactNode } from 'react'
import { getLastWaitlist } from '../../constants/api'
import { accessControlTexts } from '../../texts'
import './marquee.css'
import Marquee from 'react-fast-marquee'

const MarqueeComponent = ({
  children,
  projectId,
  marqueeSpeed,
}: {
  children?: ReactNode
  projectId: number
  marqueeSpeed: number
}) => {
  const [waitList, setWaitlist] = useState<string[]>([])

  useEffect(() => {
    ;(async () => {
      const res = await getLastWaitlist({ project_id: projectId })
      const formattedRes = res.map(({ address }) => (
        <p className='AccessControlModal_content_marquee__text'>
          {address} {accessControlTexts.marquee}
        </p>
      ))
      const duplicateArr = Array(100).fill(formattedRes).flat()
      setWaitlist(duplicateArr)
    })()
  }, [projectId])

  return (
    <Marquee
      className='AccessControlModal_content_marquee'
      autoFill
      speed={100}
      gradient
      gradientColor='#0f0f0f'
    >
      {children ? (
        children
      ) : waitList.length ? (
        waitList
      ) : (
        <p className='AccessControlModal_content_marquee__text'>
          0x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 {accessControlTexts.marquee}
        </p>
      )}
    </Marquee>
  )
}

export default MarqueeComponent
