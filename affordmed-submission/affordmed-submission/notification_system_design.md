# Notification System Design

## Stage 1

### Problem
Users on the campus notification platform are missing important updates because of high notification volume. We need a **Priority Inbox** that surfaces the top *n* (e.g. 10) unread notifications, ranked by:

1. **Type weight** — `Placement > Result > Event`
2. **Recency** — newer first (tiebreaker within the same type)

New notifications keep streaming in, so the chosen approach must update the top-*n* efficiently rather than re-sorting the full set every time.

### Priority Function
A single composite score per notification:

```
score(n) = TYPE_WEIGHT[n.Type] * 1e15 + epoch_ms(n.Timestamp)
```

`TYPE_WEIGHT = { Placement: 3, Result: 2, Event: 1 }`. The high multiplier guarantees type dominates timestamp, and timestamp acts as a tiebreaker.

### Data Structure: Bounded Min-Heap of size *n*
Maintain a min-heap of capacity *n*, keyed by `score`. For each incoming notification:

- If heap has fewer than *n* items → push.
- Else if `score(new) > score(heap.root)` → pop the root, push the new one.
- Else → discard.

This keeps the *n* highest-scoring items at all times.

### Complexity
- Building from a list of *M* items: **O(M log n)** time, **O(n)** space.
- Streaming a new item: **O(log n)** per insert.
- Reading the current top-*n*: **O(n log n)** to sort the heap snapshot.

For *n* = 10, each new notification costs ~3–4 comparisons. This is dramatically cheaper than re-sorting all *M* notifications on every update (`O(M log M)`).

### Handling “Unread”
A `Set<string>` of read IDs is consulted during ingest; read notifications are skipped. The frontend tracks read state locally (Stage 2).

### Why not a full sort?
A naive `notifications.sort(...).slice(0, n)` is acceptable for a one-off batch but becomes wasteful as the feed grows and updates frequently. The heap approach is the standard top-*k* streaming pattern and scales to large feeds.

### Code
Implementation is in `notification_app_be/src/priority_inbox.js` — `topNUnread()` for batch use and the `PriorityInbox` class for the streaming case.

### Output
See `screenshots/stage1_output.png` for the live API call result.
