// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-09
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-09",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 26852.44,
      "change": 0.6
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24063.38,
      "change": 0.16
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7258.07,
      "change": 0.01
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3523.02,
      "change": -0.73
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3859.75,
      "change": 1.52,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 82.28,
      "change": 0.33,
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
    "300308": -2.99,
    "300502": -4.22,
    "688498": -4.36,
    "688256": 3.03,
    "002384": -2.2,
    "300476": -0.73,
    "002463": -2.9,
    "300394": -2.01,
    "688019": 0.79,
    "603929": 10.0,
    "603308": -1.49,
    "688041": 5.72,
    "688361": 6.54,
    "600183": -3.03,
    "002371": -1.33,
    "002916": -3.84,
    "002475": -2.2,
    "688205": 0.62,
    "600330": -2.54
  }
};
