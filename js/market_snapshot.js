// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-11
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-11",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 25980.12,
      "change": -3.25
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 23334.34,
      "change": -3.03
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7046.57,
      "change": -2.91
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3474.63,
      "change": -2.1
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3681.64,
      "change": -1.71,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 80.89,
      "change": -1.24,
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
    "300308": -6.18,
    "300502": -7.48,
    "688498": -7.17,
    "688256": -2.5,
    "002384": -5.59,
    "300476": -6.88,
    "002463": -4.67,
    "300394": -7.62,
    "688019": -4.5,
    "603929": -5.24,
    "603308": -3.67,
    "688041": -3.71,
    "688361": -2.06,
    "600183": -4.57,
    "002371": -5.63,
    "002916": -2.96,
    "002475": -3.83,
    "688205": 3.13,
    "600330": -4.44
  }
};
