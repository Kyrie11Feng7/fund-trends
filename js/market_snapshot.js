// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-11-30
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-11-30",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27065.43,
      "change": 1.27
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24479.21,
      "change": 1.45
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7344.73,
      "change": 0.65
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3671.79,
      "change": 0.93
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3651.07,
      "change": -0.48,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 82.57,
      "change": -0.61,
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
    "300308": 3.11,
    "300502": 5.98,
    "688498": 15.84,
    "688256": 2.32,
    "002384": 10.0,
    "300476": 2.46,
    "002463": 7.51,
    "300394": 1.71,
    "688019": 7.5,
    "603929": 10.0,
    "603308": 6.83,
    "688041": 7.15,
    "688361": 10.76,
    "600183": 9.99,
    "002371": 10.0,
    "002916": 10.0,
    "002475": 0.83,
    "688205": -4.99,
    "600330": 10.01
  }
};
