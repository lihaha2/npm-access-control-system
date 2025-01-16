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
      className={`button ${secondary ? 'button_secondary' : ''} ${className}`}
      {...props}
    />
  )
}

export default Button
