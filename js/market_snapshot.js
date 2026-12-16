// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-16
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-16",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 26254.02,
      "change": 2.04
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 23466.41,
      "change": 1.56
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 6978.13,
      "change": 1.23
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3556.93,
      "change": -1.1
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3650.46,
      "change": -2.34,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 78.22,
      "change": 3.34,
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
    "300308": 6.41,
    "300502": 5.37,
    "688498": 11.96,
    "688256": -3.7,
    "002384": 4.06,
    "300476": 0.61,
    "002463": 2.18,
    "300394": 6.29,
    "688019": 0.71,
    "603929": -1.24,
    "603308": 0.64,
    "688041": -1.49,
    "688361": 1.04,
    "600183": 1.19,
    "002371": -0.39,
    "002916": -3.16,
    "002475": 3.54,
    "688205": 1.43,
    "600330": 2.79
  }
};
