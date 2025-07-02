<div align="center">
  <a href="https://entangle.fi/">
    <img src="https://docs.entangle.fi/~gitbook/image?url=https%3A%2F%2F4040807501-files.gitbook.io%2F%7E%2Ffiles%2Fv0%2Fb%2Fgitbook-x-prod.appspot.com%2Fo%2Fspaces%252F5AajewgFWO9EkufRORqL%252Fuploads%252FDfRGGJJASR0PFitX6rbx%252FTwitter%2520%281%29.png%3Falt%3Dmedia%26token%3D09e49fe6-1b92-4bed-82e6-730ba785afaf&width=1248&dpr=2&quality=100&sign=5fbbb9f4&sv=1" alt="Entangle" style="width:100%;"/>
  </a>
  <h1>Access Control Modal</h1>
</div>

## Table of Contents

- [Installation](#installation)
- [Requirements](#requirements)
  - [Libs](#libs)
  - [Font](#font)
  - [Wrapper](#wrapper)
- [Props](#props)
- [Example](#example)
- [Contributing](#contributing)

## Installation

```bash
npm i @entangle-labs/access-control-system-react
```

## Requirements

### Libs

- `react 18`
- `react-dom 18`
- `viem 2.22.8`
- `wagmi 2.14.7`
- `@tanstack/react-query 5.64.1`

### Font

Import font `Inter` or use custom

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
  rel="stylesheet"
/>
```

### Wrapper

⚠️ Warning - `<AccessControlModal />` should be inside the wagmi provider, tanstack/query-react provider.

```js
<WagmiProvider config={config}>
  <QueryClientProvider client={queryClient}>
    <AccessControlModal projectId={12345678} />
  </QueryClientProvider>
</WagmiProvider>
```

## Props

```ts
interface AccessControlModalProps {
  title?: ReactNode /** title for the form */
  projectId: number /** Get projectId from Administrator/Manager of project */
  children?: ReactNode /** A children is what you want to wrap inside AccessControlModal (App/Page/Layout/Frame) */
  additionalForm?: ReactNode /** additional JSX component for the registration form. The result of the component is passed to additionalInfo prop */
  media?: ReactNode /** JSX component for inserting media files into the right side of the modal */
  marquee?: ReactNode /** Custom JSX component for marquee if needed */
  backButton?: ReactNode /** Custom JSX component for back button */
  backUrl?: string /** URL for back button */
  disabled?: boolean /** Disable the AccessControlModal if needed*/
  additionalInfo?: Record<
    string,
    string
  > /** Passes key-value information when the Sign Up button is clicked */
  twitter?: {
    /** Used for share button */ text: string
    url?: string
  }
}
```

## Example

```js
import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { WagmiProvider } from 'wagmi'
import { config } from './constants/wagmiConfig'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import AccessControlModal from '@entangle-labs/access-control-system-react'

const FormItem = ({
  isEligible,
  setIsEligible,
}: {
  isEligible: boolean
  setIsEligible: (isEligible: boolean) => void
}) => {
  const handleClick = () => {
    setIsEligible(true)
  }

  return (
    <div>
      <p>Are you eligible?</p>
      <button onClick={handleClick} disabled={isEligible}>
        Yes
      </button>
    </div>
  )
}

const App = () => {
  const [isEligible, setIsEligible] = useState(false)
  const [queryClient] = useState(() => new QueryClient())

  return (
    <StrictMode>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          {/* <AccessControlModal projectId={12345678} /> */}
          <AccessControlModal
            title='Welcome to Trillion Beta'
            projectId={12345678}
            additionalForm={<FormItem isEligible={isEligible} setIsEligible={setIsEligible} />}
            additionalInfo={{ isEligible: String(isEligible) }}
            media={
              <img src='https://blog.entangle.fi/content/images/size/w2000/2024/02/Introducing-Entangle.jpg' />
            }
            marquee={Array.from({ length: 100 }).flatMap(() => ' Welcome to Entangle ')}
            backButton={
              <img
                src='https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Back-to-the-future-logo.svg/1200px-Back-to-the-future-logo.svg.png'
                width={16 * 4}
                height={9 * 4}
              />
            }
            backUrl='https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Back-to-the-future-logo.svg/1200px-Back-to-the-future-logo.svg.png'
            twitter={{
              text: 'Simple text',
              url: 'https://entangle.fi',
            }}
            text={{whitelist: `Congratulations! You now have immediate access to explore Xyber's early build.`, waitlist: `You will have access to explore Xyber's early build soon.`}}
            disabled={false}
          >
            My App
          </AccessControlModal>
        </QueryClientProvider>
      </WagmiProvider>
    </StrictMode>
  )
}

export default App
```

## Contributing

### Commit Message Convention

This convention involves a structure that begins with a commit type, followed by an optional scope modifier, a message, and a body or footer for additional information. The main components are:

#### Type: Indicates the type of change the commit contains:

- `feat`: New functionality for the user (minor version bump <code>0.<span style='color:lightgreen;'>1</span>.0</code>).
- `fix`: Bug fix for user (patch version bump <code>0.0.<span style='color:lightgreen;'>1</span></code>).
- `docs`: Changes in documentation.
- `style`: Changes that do not affect the meaning of the code (formatting, missing semicolons, etc.).
- `refactor`: A code change that does not fix a bug or add functionality.
- `perf`: Code changes that improve performance.
- `test`: Adding missing tests or correcting existing tests.
- `chore`: Routine tasks, configuration changes, etc. (do not change source or test code).

### Example

- `feat(authentication): add 'remember me' button`
- `fix(release): handle exceptions in release process`
- `docs(readme): update install instructions`
- `refactor(core): improve caching logic for performance`
