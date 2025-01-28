import type { Address } from 'viem'

export interface LastWaitlistItem {
  address: string
  created_at: string
}

export interface CheckWalletResult {
  status: 'waitlist' | 'whitelist' | 'unknown'
}

export const api = (...[url, init]: Parameters<typeof fetch>) =>
  fetch(`https://trillion-wl-backend.ent-dx.com${url}`, init)

export const checkWallet = async (props: {
  address: Address
  project_id: number
  signature: string
}) => {
  try {
    const res = await api('/wl/api/checkWallet', {
      method: 'POST',
      headers: {
        // accept: 'text/plain',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(props),
    })

    if (!res.ok) {
      throw new Error(res.statusText)
    }

    const data: CheckWalletResult = await res.json()
    // Return true if project allowed, false otherwise.
    return data
  } catch (_error) {
    return { status: 'unknown' } as CheckWalletResult
  }
}

export const checkCodeResStatuses = {
  1: 'Code valid, address binded.',
  2: "Code invalid, there's no such code.",
  3: 'Code invalid, code is already used (out of code capacity).',
  4: 'Code is invalid, deadline reached.',
}

export const checkCode = async (props: {
  address: Address
  project_id: number
  access_code: string
  additional_info?: Record<string, string>
}) => {
  try {
    const res = await api('/wl/api/checkCode', {
      method: 'POST',
      headers: {
        // accept: 'text/plain',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(props),
    })

    if (!res.ok) {
      throw new Error(res.statusText)
    }

    const data: 1 | 2 | 3 | 4 = await res.json()

    // if (data !== 1) {
    //   throw new Error(checkCodeResStatuses[data])
    // }

    return data
  } catch (_error) {
    console.log('Error:', _error)
    return 4
  }
}

export const joinWaitlist = async (props: {
  address: Address
  project_id: number
  additional_info?: Record<string, string>
}) => {
  try {
    const res = await api('/wl/api/joinWaitlist', {
      method: 'POST',
      headers: {
        // accept: 'text/plain',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(props),
    })

    if (!res.ok) {
      throw new Error(res.statusText)
    }

    const data: boolean = await res.json()

    // Returns true if joined list, false - if already joined.
    return data
  } catch (_error) {
    return undefined
  }
}

export const getLastWaitlist = async ({
  project_id,
  signal,
}: {
  project_id: number
  signal?: AbortSignal | null | undefined
}) => {
  try {
    const res = await api(`/wl/api/lastWaitlist?project_id=${project_id}`, {
      headers: {
        // accept: 'text/plain',
        'Content-Type': 'application/json',
      },
      signal,
    })

    if (!res.ok) {
      throw new Error(res.statusText)
    }

    const data: LastWaitlistItem[] = await res.json()

    return data
  } catch (_error) {
    return []
  }
}
