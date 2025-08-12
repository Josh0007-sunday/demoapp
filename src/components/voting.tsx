// src/components/Voting.tsx
import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { useVotingContract } from '../hooks/contract'
import { metaMask } from 'wagmi/connectors'
import { useState } from 'react'

export function Voting() {
  const { address, isConnected, chain } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()
  const { yesVotes, noVotes, totalVotes, vote } = useVotingContract()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleConnect = () => {
    connect({ connector: metaMask() })
  }

  const handleVote = async (voteFor: boolean) => {
    if (!isConnected) {
      setError('Please connect your wallet first')
      return
    }

    if (chain?.id !== 2810) {
      setError('Please switch to Morph Testnet')
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      await vote(voteFor)
    } catch (err) {
      console.error('Voting error:', err)
      setError(err instanceof Error ? err.message : 'Transaction failed')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="connect-wallet">
        <button onClick={handleConnect}>
          <img src="/metamask-fox.svg" alt="MetaMask" width={20} height={20} />
          Connect MetaMask
        </button>
        {error && <p className="error">{error}</p>}
      </div>
    )
  }

  return (
    <div className="voting-container">
      <div className="wallet-header">
        <p>Connected with: {address}</p>
        <button onClick={() => disconnect()} className="disconnect">
          Disconnect
        </button>
      </div>

      <h2>Package Voting</h2>
      
      <div className="vote-buttons">
        <button 
          onClick={() => handleVote(true)} 
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Vote Yes 👍'}
        </button>
        <button 
          onClick={() => handleVote(false)} 
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Vote No 👎'}
        </button>
      </div>
      
      {error && <p className="error">{error}</p>}
      
      <div className="vote-results">
        <h3>Results</h3>
        <p>Total Votes: {totalVotes?.toString() ?? '0'}</p>
        <p>Yes Votes: {yesVotes?.toString() ?? '0'}</p>
        <p>No Votes: {noVotes?.toString() ?? '0'}</p>
      </div>
    </div>
  )
}