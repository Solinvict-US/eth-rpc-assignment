# ETH Block Time Logger Assignment

Write a Node.js script that fetches the latest 10 Ethereum blocks from `https://ethereum-rpc.publicnode.com`, computes time differences between consecutive blocks, writes results to `blocktimes.txt`, and prints the average.

Requirements:
- Use only built-in Node.js modules.
- Fetch the latest block number, then fetch next 10 blocks (`eth_getBlockByNumber`).
- Output format (both console and `blocktimes.txt`):

```
Block NUMBER - TIMESTAMP
Block NUMBER - TIMESTAMP - diff: Xs
... (10 blocks total)
Average block time: X.Xs
```

Notes:
- Timestamps are unix seconds (milliseconds). Diffs can be 0 and must be handled.
- Handle HTTP 429 (if so) with simple retry (max 3 attempts, exponential backoff).
- Keep implementation short and simple.

Run:

```
npm install
npm run start
```

That's it. Keep files minimal and clear.

- The included `blocktimes.txt` will show output from a real run
- Timestamps can be identical between consecutive blocks
- RPC might have rate limits - delay requests if needed
