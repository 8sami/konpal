type BatchStatus = "planned" | "planted" | "verified"

type Batch = {
  name: string
  date: string
  treesPlanted: number
  fundingReceived: number | null
  fundingSpent: number | null
  currency: string | null
  status: BatchStatus
}

// TODO(confirm): real progress numbers and batch history from the team.
// The page renders an empty state while this is null or the array is empty.
export const plantedTrees: number | null = null

export const batches: Batch[] = []

export const lastUpdated: string | null = null

// TODO(confirm): add the public funding ledger URL if one exists.
export const ledgerUrl: string | null = null
