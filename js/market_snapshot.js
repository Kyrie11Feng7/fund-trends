// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-21
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-21",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27813.29,
      "change": -0.05
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24971.42,
      "change": 0.33
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7339.45,
      "change": 0.52
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3642.78,
      "change": 2.53
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3637.4,
      "change": -1.1,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 81.2,
      "change": 0.63,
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
    "300308": -1.42,
    "300502": -1.01,
    "688498": -1.0,
    "688256": -2.51,
    "002384": -0.27,
    "300476": -0.71,
    "002463": -1.21,
    "300394": 1.03,
    "688019": -0.01,
    "603929": -1.32,
    "603308": 1.75,
    "688041": -3.95,
    "688361": -1.0,
    "600183": -0.28,
    "002371": -0.63,
    "002916": -2.06,
    "002475": 1.61,
    "688205": -0.71,
    "600330": 2.11
  }
};
