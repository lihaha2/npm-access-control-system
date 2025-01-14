import type { ReactNode } from 'react'
import Button from '../Button/Button'
import Card from '../Card/Card'
import './signup.css'

const SignUp = ({ children }: { children: ReactNode }) => {
  return (
    <Card title='Sign Up for Beta'>
      <div className='signup_form'>
        <div className='input_group'>
          <h3>Wallet</h3>
          <input placeholder='* Paste your wallet address here' />
        </div>
        {children}
        <div className='input_group'>
          <h3>Access Code</h3>
          <input placeholder='Paste access code if you have one' />
        </div>
        <Button disabled>Fill the form to Sign Up</Button>
      </div>
    </Card>
  )
}

export default SignUp
