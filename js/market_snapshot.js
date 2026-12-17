// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-17
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-17",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27083.9,
      "change": 3.17
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24145.91,
      "change": 2.97
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7129.65,
      "change": 2.23
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3553.97,
      "change": -0.08
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3690.87,
      "change": 1.43,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 80.45,
      "change": 3.22,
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
    "300308": 2.92,
    "300502": 1.46,
    "688498": -0.86,
    "688256": -0.26,
    "002384": 6.12,
    "300476": 1.68,
    "002463": 3.9,
    "300394": 0.88,
    "688019": -1.57,
    "603929": 0.02,
    "603308": 0.46,
    "688041": 0.92,
    "688361": -4.79,
    "600183": 3.25,
    "002371": -1.45,
    "002916": 2.02,
    "002475": 3.1,
    "688205": -0.72,
    "600330": 0.6
  }
};
