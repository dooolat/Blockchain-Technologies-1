// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract IndustryUseCase {

    struct Candidate {
        string name;
        uint256 votes;
    }

    Candidate[] public candidates;
    mapping(address => bool) public hasVoted;

    function addCandidate(string memory name) external {
        candidates.push(Candidate(name, 0));
    }

    function vote(uint256 candidateId) external {
        require(!hasVoted[msg.sender], "Already voted");
        require(candidateId < candidates.length, "Invalid candidate");

        candidates[candidateId].votes++;
        hasVoted[msg.sender] = true;
    }

    function getCandidatesCount() external view returns (uint256) {
        return candidates.length;
    }
}
