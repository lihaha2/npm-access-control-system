import { accessControlTexts } from '../../constants/texts'
import './decorations.css'

const OrDecor = () => {
  return (
    <div className='AccessControlModal_orwrapper'>
      <div className='AccessControlModal_ordecor' />
      <div>{accessControlTexts.or}</div>
      <div className='AccessControlModal_ordecor' />
    </div>
  )
}

export default OrDecor
