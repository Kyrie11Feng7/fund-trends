// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-12
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-12",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 26312.85,
      "change": 1.28
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 23587.96,
      "change": 1.09
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7066.17,
      "change": 0.28
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3560.25,
      "change": 0.31
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3754.47,
      "change": 0.23,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 76.82,
      "change": -6.21,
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
    "300308": 0.77,
    "300502": -1.92,
    "688498": -3.67,
    "688256": -1.75,
    "002384": -2.26,
    "300476": -2.19,
    "002463": -1.9,
    "300394": -2.8,
    "688019": -1.44,
    "603929": -3.71,
    "603308": -1.96,
    "688041": -4.38,
    "688361": -3.16,
    "600183": -1.96,
    "002371": -5.69,
    "002916": -2.08,
    "002475": -1.99,
    "688205": 3.13,
    "600330": -2.62
  }
};
