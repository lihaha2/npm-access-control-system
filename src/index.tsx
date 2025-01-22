import AccessControlModal from './AccessControlModal'

/* For dev mode; Comment for production npm module */

// import { StrictMode, useState } from 'react' // dev
// import { createRoot } from 'react-dom/client' // dev
// import { WagmiProvider } from 'wagmi' // dev
// import { config } from './constants/wagmiConfig' // dev
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query' // dev

// const App = () => {
//   const [queryClient] = useState(() => new QueryClient()) // dev

//   return (
//     <StrictMode>
//       <WagmiProvider config={config}>
//         <QueryClientProvider client={queryClient}>
//           <AccessControlModal
//             title='Welcome to Trillion Beta'
//             projectId={12345678}
//             backUrl='https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Back-to-the-future-logo.svg/1200px-Back-to-the-future-logo.svg.png'
//             twitter={{
//               text: 'Simple text',
//               url: 'https://entangle.fi',
//             }}
//             disabled={false}
//           >
//             My App
//           </AccessControlModal>
//         </QueryClientProvider>
//       </WagmiProvider>
//     </StrictMode>
//   )
// }

// createRoot(document.getElementById('root')!).render(<App />)

/* dev end */

export default AccessControlModal
