import type { Address } from 'viem'

export interface LastWaitlistItem {
  address: string
  created_at: string
}

export const api = (...[url, init]: Parameters<typeof fetch>) =>
  fetch(`https://trillion-wl-backend.ent-dx.com${url}`, init)

export const checkWallet = async (props: { address: Address; project_id: number }) => {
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

    const data: boolean = await res.json()
    // Return true if project allowed, false otherwise.
    return data
  } catch (_error) {
    return false
  }
}

const checkCodeResStatuses = {
  1: 'code valid, address binded.',
  2: "code invalid, there's no such code.",
  3: 'code invalid, code is already used (out of code capacity).',
  4: 'code is invalid, deadline reached.',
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

    if (data !== 1) {
      throw new Error(checkCodeResStatuses[data])
    }

    return !!data
  } catch (_error) {
    console.log('Error:', _error)
    return false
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

export const getLastWaitlist = async ({ project_id }: { project_id: number }) => {
  try {
    const res = await api(`/wl/api/lastWaitlist?project_id=${project_id}`, {
      headers: {
        // accept: 'text/plain',
        'Content-Type': 'application/json',
      },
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
