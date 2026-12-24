// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-24
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-24",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 28080.94,
      "change": 0.77
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 25223.24,
      "change": 0.78
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7431.81,
      "change": 0.72
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3621.78,
      "change": 0.81
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3655.4,
      "change": 1.02,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 80.77,
      "change": -0.64,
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
    "300308": 0.47,
    "300502": -1.01,
    "688498": 3.0,
    "688256": -0.69,
    "002384": -0.06,
    "300476": 1.41,
    "002463": 0.94,
    "300394": -2.86,
    "688019": 0.75,
    "603929": -0.18,
    "603308": 2.52,
    "688041": 1.01,
    "688361": 0.36,
    "600183": 0.75,
    "002371": -0.39,
    "002916": 0.7,
    "002475": 2.93,
    "688205": -0.9,
    "600330": 2.04
  }
};
