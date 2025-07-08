import { useEffect, useState, type ReactNode } from 'react'
import { getLastWaitlist } from '../../constants/api'
import { accessControlTexts } from '../../texts'
import './marquee.css'

const Marquee = ({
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
      // scrolldelay='1'
      scrollamount={marqueeSpeed}
    >
      {children || waitList.length
        ? waitList
        : `0x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa00x6b9AC917C4c4ab3ca7A4e7f2544520E29c220B66 ${accessControlTexts.marquee}\xa0\xa0\xa0\xa0`}
      {/* @ts-ignore */}
    </marquee>
  )
}

export default Marquee
