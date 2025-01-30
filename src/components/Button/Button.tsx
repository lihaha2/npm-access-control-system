import './button.css'

const Button = ({
  className,
  secondary,
  ...props
}: React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & { secondary?: boolean }) => {
  return (
    <button
      className={`AccessControlModal_button ${secondary ? 'AccessControlModal_button_secondary' : ''} ${className || ''}`}
      {...props}
    />
  )
}

export default Button
