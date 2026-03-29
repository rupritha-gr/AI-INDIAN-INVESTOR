import json
import time
import threading
from http.server import HTTPServer, SimpleHTTPRequestHandler
import yfinance as yf

# Cache data to avoid rate-limits
market_cache = {
    'timestamp': 0,
    'data': None
}
CACHE_TTL = 60 # seconds

# Symbols mapping (Key: Frontend symbol, Value: Yahoo Finance symbol)
SYMBOLS = {
    # Indices
    'NIFTY 50': '^NSEI',
    'SENSEX': '^BSESN',
    'BANK NIFTY': '^NSEBANK',
    'NIFTY IT': '^CNXIT',
    'NIFTY MIDCAP': '^NSEMDCP50',
    # Stocks
    'RELIANCE': 'RELIANCE.NS',
    'TCS': 'TCS.NS',
    'HDFCBANK': 'HDFCBANK.NS',
    'INFY': 'INFY.NS',
    'ICICIBANK': 'ICICIBANK.NS',
    'BHARTIARTL': 'BHARTIARTL.NS',
    'SBIN': 'SBIN.NS',
    'ITC': 'ITC.NS',
    'LT': 'LT.NS',
    'TATAMOTORS': 'TATAMOTORS.NS',
    'WIPRO': 'WIPRO.NS',
    'ADANIENT': 'ADANIENT.NS',
    'SUNPHARMA': 'SUNPHARMA.NS',
    'HCLTECH': 'HCLTECH.NS',
    'MARUTI': 'MARUTI.NS',
    'AXISBANK': 'AXISBANK.NS',
    'BAJFINANCE': 'BAJFINANCE.NS',
    'TITAN': 'TITAN.NS',
    'POWERGRID': 'POWERGRID.NS',
    'COALINDIA': 'COALINDIA.NS',
}

def fetch_live_data():
    global market_cache
    if time.time() - market_cache['timestamp'] < CACHE_TTL and market_cache['data']:
        return market_cache['data']

    print("[API] Fetching live data from Yahoo Finance...")
    try:
        tickers = yf.Tickers(" ".join(SYMBOLS.values()))
        live_data = {'indices': {}, 'stocks': {}}

        # Process indices
        index_names = ['NIFTY 50', 'SENSEX', 'BANK NIFTY', 'NIFTY IT', 'NIFTY MIDCAP']
        stock_names = [s for s in SYMBOLS.keys() if s not in index_names]

        for frontend_sym, yf_sym in SYMBOLS.items():
            info = tickers.tickers[yf_sym].info
            
            # yfinance returns different fields based on the symbol type, we grab regularMarketPrice/previousClose
            price = info.get('regularMarketPrice') or info.get('currentPrice') or info.get('previousClose', 0)
            prev_close = info.get('regularMarketPreviousClose') or info.get('previousClose') or price
            
            if price == 0:
                continue
                
            change_pts = price - prev_close
            change_pct = (change_pts / prev_close * 100) if prev_close else 0

            if frontend_sym in index_names:
                live_data['indices'][frontend_sym] = {
                    'value': price,
                    'change': change_pct,
                    'points': change_pts
                }
            else:
                live_data['stocks'][frontend_sym] = {
                    'price': price,
                    'change': change_pct
                }

        market_cache['data'] = live_data
        market_cache['timestamp'] = time.time()
        print("[API] Successfully updated live data.")
        return live_data
    except Exception as e:
        print(f"[API] Error fetching data: {e}")
        # If error, return latest cache even if expired
        return market_cache['data'] or {'error': str(e)}

class InvestIQHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/api/market':
            # Handle API route
            data = fetch_live_data()
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps(data).encode('utf-8'))
        else:
            # Fallback to static file server (index.html, app.js, etc.)
            super().do_GET()

def run_server(port=8080):
    server_address = ('', 8080)
    httpd = HTTPServer(server_address, InvestIQHandler)
    print(f"InvestIQ Live Backend starting on port {port}...")
    print(f"Open http://localhost:{port} in your browser")
    httpd.serve_forever()

if __name__ == '__main__':
    # Initial fetch in background thread so server starts instantly
    threading.Thread(target=fetch_live_data, daemon=True).start()
    run_server()
