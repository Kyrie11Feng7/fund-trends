// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-07
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-07",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 26454.18,
      "change": -1.64
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 23826.04,
      "change": -1.49
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7222.54,
      "change": -1.02
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3502.17,
      "change": 0.95
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3802.63,
      "change": 0.51,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 81.23,
      "change": -2.31,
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
    "300308": -6.91,
    "300502": -8.08,
    "688498": -7.7,
    "688256": -0.59,
    "002384": -9.59,
    "300476": -6.23,
    "002463": -8.43,
    "300394": -5.81,
    "688019": -3.39,
    "603929": -3.68,
    "603308": -4.8,
    "688041": -3.11,
    "688361": 2.5,
    "600183": -6.97,
    "002371": -2.71,
    "002916": -7.44,
    "002475": -2.03,
    "688205": 0.21,
    "600330": -5.65
  }
};
