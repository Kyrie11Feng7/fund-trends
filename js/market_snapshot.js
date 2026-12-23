// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-23
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-23",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27614.11,
      "change": 0.31
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24795.22,
      "change": 0.2
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7322.55,
      "change": 0.06
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3592.58,
      "change": 1.32
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3594.2,
      "change": -0.36,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 81.05,
      "change": -3.9,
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
    "300308": -6.38,
    "300502": -6.0,
    "688498": -0.07,
    "688256": -0.56,
    "002384": -5.99,
    "300476": -5.19,
    "002463": -6.92,
    "300394": -2.59,
    "688019": -1.52,
    "603929": -5.13,
    "603308": -3.8,
    "688041": -0.07,
    "688361": -3.13,
    "600183": -6.19,
    "002371": -2.46,
    "002916": -7.52,
    "002475": -3.16,
    "688205": 0.38,
    "600330": -5.71
  }
};
