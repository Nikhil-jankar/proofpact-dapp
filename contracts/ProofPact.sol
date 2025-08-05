// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract ProofPact {
    string public message;
    string[] public messages;

    constructor(string memory _message) {
        message = _message;
        messages.push(_message);
    }

    function setMessage(string memory _newMessage) public {
        message = _newMessage;
        messages.push(_newMessage);
    }

    function getAllMessages() public view returns (string[] memory) {
        return messages;
    }
}
