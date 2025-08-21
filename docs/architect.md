client > cloudflare worker > proxy server > ai gateway > openai api


```mermaid
sequenceDiagram
    participant YourPC as Máy cá nhân (Script)
    participant Polygon as Polygon.io API
    participant CF_Worker as Cloudflare Worker
    participant ProxyServer as Express Proxy (Railway)
    participant CF_Gateway as Cloudflare AI Gateway
    participant OpenAI as OpenAI API

    YourPC->>Polygon: GET /v2/aggs/ticker/TSLA/...
    Polygon-->>YourPC: Dữ liệu giá cổ phiếu
    
    YourPC->>CF_Worker: POST / (body: {"prompt": "dữ liệu..."})
    CF_Worker->>ProxyServer: POST /api/ask (body: {"prompt": "dữ liệu..."})
    
    ProxyServer->>CF_Gateway: POST /v1/... (Gọi API OpenAI)
    CF_Gateway->>OpenAI: POST /v1/chat/completions
    OpenAI-->>CF_Gateway: Kết quả phân tích
    CF_Gateway-->>ProxyServer: Kết quả phân tích
    
    ProxyServer-->>CF_Worker: Response JSON (chứa kết quả)
    CF_Worker-->>YourPC: Response JSON (chứa kết quả)
    
    YourPC->>YourPC: In báo cáo ra console
```