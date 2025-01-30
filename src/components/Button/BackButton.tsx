import type { ReactNode } from 'react'

const BackButton = ({ backUrl, children }: { backUrl?: string; children?: ReactNode }) => {
  return (
    <button
      onClick={() => window.open(backUrl)}
      className={`AccessControlModal_backButton ${!backUrl ? 'AccessControlModal_invisible' : ''}`}
    >
      <div className='AccessControlModal_backButton_content'>
        <svg
          width='6'
          height='10'
          viewBox='0 0 6 10'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
          className='AccessControlModal_backButton_icon'
        >
          <path d='M5 1L1 5L5 9' strokeLinecap='round' />
        </svg>
        {children || 'Back'}
      </div>
    </button>
  )
}

export default BackButton
