"""Market-data adapter placeholder.

The MVP calculation path accepts manual inputs. A future adapter can fetch
observations from a market-data source and feed the same calculation service.
"""

from __future__ import annotations

from typing import Any


class MarketDataAdapter:
    name = "market_data"

    def fetch(self, indicator_id: str) -> dict[str, Any]:
        raise NotImplementedError(
            f"Market data adapter is not configured for {indicator_id}. Use manual inputs."
        )
