// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-03
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-03",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27367.56,
      "change": -0.57
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24689.01,
      "change": -0.45
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7401.26,
      "change": -0.04
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3517.81,
      "change": -0.64
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3742.48,
      "change": 1.71,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 85.77,
      "change": -1.41,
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
    "300308": -2.12,
    "300502": -3.53,
    "688498": 1.41,
    "688256": -4.96,
    "002384": 0.01,
    "300476": -1.36,
    "002463": -1.61,
    "300394": 1.77,
    "688019": 0.48,
    "603929": 1.17,
    "603308": 0.37,
    "688041": -0.9,
    "688361": -1.49,
    "600183": -1.48,
    "002371": -3.07,
    "002916": -3.96,
    "002475": 0.87,
    "688205": -1.49,
    "600330": 0.48
  }
};
