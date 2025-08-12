import { useReadContract, useWriteContract } from 'wagmi'
import artifact from '../../../hardhat/artifacts/contracts/vote.sol/PackageVoting.json'

const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS as `0x${string}`
const votingContractAbi = artifact.abi

export function useVotingContract() {
  const { writeContract } = useWriteContract()
  
  // Read functions
  const { data: yesVotes } = useReadContract({
    address: contractAddress,
    abi: votingContractAbi,
    functionName: 'yesVotes',
  })

  const { data: noVotes } = useReadContract({
    address: contractAddress,
    abi: votingContractAbi,
    functionName: 'noVotes',
  })

  const { data: totalVotes } = useReadContract({
    address: contractAddress,
    abi: votingContractAbi,
    functionName: 'totalVotes',
  })

  // Write function with TypeScript type
  const vote = (voteFor: boolean) => {
    writeContract({
      address: contractAddress,
      abi: votingContractAbi,
      functionName: 'vote',
      args: [voteFor],
    })
  }

  return {
    yesVotes: yesVotes as bigint | undefined,
    noVotes: noVotes as bigint | undefined,
    totalVotes: totalVotes as bigint | undefined,
    vote,
  }
}