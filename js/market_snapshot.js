// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-18
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-18",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27349.36,
      "change": -0.21
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24458.54,
      "change": 0.16
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7223.3,
      "change": 0.37
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3552.74,
      "change": -0.03
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3654.39,
      "change": -2.15,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 81.11,
      "change": 0.24,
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
    "300308": -1.31,
    "300502": -2.26,
    "688498": -1.48,
    "688256": -0.74,
    "002384": -4.18,
    "300476": -1.55,
    "002463": -1.19,
    "300394": -2.08,
    "688019": -0.39,
    "603929": -2.02,
    "603308": -1.38,
    "688041": 1.34,
    "688361": -0.3,
    "600183": -1.87,
    "002371": 1.66,
    "002916": -0.58,
    "002475": 0.22,
    "688205": -1.54,
    "600330": -3.55
  }
};
