// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-04
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-04",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27050.13,
      "change": -2.03
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24297.34,
      "change": -1.92
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7329.1,
      "change": -1.04
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3469.14,
      "change": -1.38
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3789.95,
      "change": 0.51,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 82.63,
      "change": -2.05,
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
    "300308": -9.12,
    "300502": -8.24,
    "688498": -3.54,
    "688256": -2.4,
    "002384": -9.55,
    "300476": -6.06,
    "002463": -6.87,
    "300394": -11.52,
    "688019": -2.13,
    "603929": -6.85,
    "603308": -5.41,
    "688041": -2.01,
    "688361": -0.69,
    "600183": -8.2,
    "002371": -0.02,
    "002916": -5.54,
    "002475": -4.28,
    "688205": -1.33,
    "600330": -8.26
  }
};
