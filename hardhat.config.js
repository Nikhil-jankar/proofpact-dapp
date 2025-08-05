require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.18",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545", // Ganache RPC URL
      accounts: [
        "d9f69401dfe60bd5d33a23a00475a5fac906ad949c01934a6db5eb85dd7e3809" // Get this from Ganache GUI → click key icon 🔑
      ]
    }
  }
};
