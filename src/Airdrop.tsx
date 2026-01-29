import { useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

export const Airdrop = () => {
  const { connection } = useConnection();
  const wallet = useWallet();
  const [value, setValue] = useState(1);
  const airdropSols = async () => {
    if (wallet.publicKey == null) {
      alert("Connect the wallet first");
      return;
    }
    await connection.requestAirdrop(
      wallet.publicKey,
      (value) * LAMPORTS_PER_SOL,
    );
    alert(`${value || 0} SOL airdroped`)
  };
  return (
    <div>
      <input
        type="number"
        placeholder="no. of Sols to Airdrop"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
      <button onClick={airdropSols}>Airdop</button>
    </div>
  );
};
