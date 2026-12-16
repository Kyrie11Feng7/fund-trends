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
      "value": 25728.48,
      "change": -0.86
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 23106.43,
      "change": -0.87
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 6893.46,
      "change": -1.3
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3554.26,
      "change": -1.18
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3706.88,
      "change": -0.84,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 76.21,
      "change": 0.69,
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
    "300308": 5.74,
    "300502": 5.38,
    "688498": 12.37,
    "688256": -2.4,
    "002384": 3.93,
    "300476": 1.43,
    "002463": 2.33,
    "300394": 7.13,
    "688019": 2.96,
    "603929": 0.65,
    "603308": 1.57,
    "688041": 0.56,
    "688361": 3.78,
    "600183": 1.69,
    "002371": 1.79,
    "002916": -2.1,
    "002475": 3.14,
    "688205": 1.43,
    "600330": 1.36
  }
};
