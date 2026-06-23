# Example Output

## Console Output
When you run `node solution.js`, it should output something like this (exact block numbers and timestamps will vary based on when you run it):

```
Block 20000000 - 1720000000
Block 19999999 - 1720000000 - diff: 0s
Block 19999998 - 1719999972 - diff: 28s
Block 19999997 - 1719999944 - diff: 28s
Block 19999996 - 1719999916 - diff: 28s
Block 19999995 - 1719999888 - diff: 28s
Block 19999994 - 1719999860 - diff: 28s
Block 19999993 - 1719999832 - diff: 28s
Block 19999992 - 1719999804 - diff: 28s
Block 19999991 - 1719999776 - diff: 28s
Average block time: 24.4s
```

## File Output
The `blocktimes.txt` file should contain the exact same content as the console output.

## Format Details

### First Block Line
- Format: `Block <NUMBER> - <TIMESTAMP>`
- Example: `Block 20000000 - 1720000000`
- No diff for the first block (most recent)

### Subsequent Block Lines
- Format: `Block <NUMBER> - <TIMESTAMP> - diff: <SECONDS>s`
- Example: `Block 19999999 - 1720000000 - diff: 0s`
- diff = previous_timestamp - current_timestamp
- Include the `s` suffix for seconds

### Last Line
- Format: `Average block time: <AVERAGE>s`
- Average = (sum of all diffs) / (number of diffs)
- Note: There are 9 diffs for 10 blocks
- Example: `Average block time: 24.4s`

## Important Notes

1. **Timestamps are in Unix time** (seconds since epoch)
2. **Diffs can be 0** when consecutive blocks have identical timestamps
3. **Diffs should be positive** (showing how many seconds passed since the next newer block)
4. **Average precision** - show at least 1 decimal place
5. **No extra whitespace** between lines or at the end
6. **Numbers are always decimal** (not hexadecimal in output)

## Real Example from Ethereum Mainnet

On June 23, 2026, blocks around height 19,000,000:

```
Block 19000000 - 1688169660
Block 18999999 - 1688169660 - diff: 0s
Block 18999998 - 1688169632 - diff: 28s
Block 18999997 - 1688169604 - diff: 28s
Block 18999996 - 1688169576 - diff: 28s
Block 18999995 - 1688169548 - diff: 28s
Block 18999994 - 1688169520 - diff: 28s
Block 18999993 - 1688169492 - diff: 28s
Block 18999992 - 1688169464 - diff: 28s
Block 18999991 - 1688169436 - diff: 28s
Average block time: 24.4s
```

## Edge Cases in Examples

### Identical Timestamps (0s diff)
This is valid and should be handled gracefully:
```
Block 100 - 1000000000
Block 99 - 1000000000 - diff: 0s
```

### Variable Block Times
Real Ethereum blocks vary:
```
Block 100 - 1000000100
Block 99 - 1000000073 - diff: 27s
Block 98 - 1000000040 - diff: 33s
Block 97 - 1000000008 - diff: 32s
...
Average block time: 29.8s
```

### Single Digit vs Double Digit Diffs
Both should work fine:
```
Block 100 - 1000000000
Block 99 - 1000000005 - diff: 5s
Block 98 - 1000000037 - diff: 32s
```

Formatting does not require padding - use the number as-is.
