import { StrictMode, useState } from 'react' // dev
import { createRoot } from 'react-dom/client' // dev
import { WagmiProvider } from 'wagmi' // dev
import { config } from './constants/wagmiConfig' // dev
import { QueryClient, QueryClientProvider } from '@tanstack/react-query' // dev
import AccessControlModal from '.'

const App = () => {
  const [queryClient] = useState(() => new QueryClient()) // dev

  return (
    <StrictMode>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <AccessControlModal
            projectId={46144}
            backUrl='https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Back-to-the-future-logo.svg/1200px-Back-to-the-future-logo.svg.png'
            twitter={{
              text: 'Simple text',
              url: 'https://entangle.fi',
            }}
            disabled={false}
            text={{
              whitelist: `Congratulations! You now have immediate access to explore Xyber's early build.`,
              waitlist: `You will have access to explore Xyber's early build soon.`,
            }}
          >
            My App
          </AccessControlModal>
        </QueryClientProvider>
      </WagmiProvider>
    </StrictMode>
  )
}

createRoot(document.getElementById('root')!).render(<App />)

export default App
