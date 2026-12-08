// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-08
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-08",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 26708.51,
      "change": 0.96
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24034.32,
      "change": 0.87
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7261.29,
      "change": 0.54
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3548.75,
      "change": 1.33
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3789.05,
      "change": 0.11,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 82.22,
      "change": 0.77,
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
    "300308": 1.81,
    "300502": 2.54,
    "688498": 3.17,
    "688256": -0.14,
    "002384": 2.92,
    "300476": 1.6,
    "002463": 3.98,
    "300394": 6.01,
    "688019": 5.78,
    "603929": 2.93,
    "603308": 4.26,
    "688041": 5.95,
    "688361": 3.15,
    "600183": 1.83,
    "002371": 0.78,
    "002916": 3.05,
    "002475": 0.64,
    "688205": -0.32,
    "600330": 4.18
  }
};
