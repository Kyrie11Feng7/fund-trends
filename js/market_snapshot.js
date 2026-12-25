// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-25
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-25",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 28003.51,
      "change": 0.5
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 25187.15,
      "change": 0.63
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7430.93,
      "change": 0.71
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3621.78,
      "change": 0.81
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3653.85,
      "change": 0.97,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 80.6,
      "change": -0.85,
      "unit": "/bbl"
    },
    {
      "key": "us10y",
      "name": "美债10年",
      "code": "US10Y",
      "unit": "%",
      "value": null,
      "change": null,
      "note": "暂未获取"
    }
  ],
  "stockChanges": {
    "300308": -4.2,
    "300502": -3.36,
    "688498": -8.79,
    "688256": -3.92,
    "002384": -4.9,
    "300476": -5.38,
    "002463": -2.96,
    "300394": -3.43,
    "688019": -4.95,
    "603929": -4.16,
    "603308": -3.41,
    "688041": -1.0,
    "688361": -5.75,
    "600183": -4.12,
    "002371": -3.88,
    "002916": -2.79,
    "002475": -3.03,
    "688205": 1.72,
    "600330": -4.45
  }
};
