// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-15
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-15",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 25951.63,
      "change": -1.37
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 23308.75,
      "change": -1.18
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 6984.58,
      "change": -1.15
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3598.58,
      "change": -0.94
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3725.25,
      "change": 0.97,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 77.95,
      "change": 0.55,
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
    "300308": -0.98,
    "300502": 1.58,
    "688498": -0.46,
    "688256": 1.14,
    "002384": -0.56,
    "300476": -1.31,
    "002463": -0.55,
    "300394": -0.94,
    "688019": -0.05,
    "603929": -0.87,
    "603308": -0.46,
    "688041": -2.0,
    "688361": 0.44,
    "600183": -0.83,
    "002371": 4.14,
    "002916": -1.43,
    "002475": 1.01,
    "688205": 2.21,
    "600330": -0.96
  }
};
