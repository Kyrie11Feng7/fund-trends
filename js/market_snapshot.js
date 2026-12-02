// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-02
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-02",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27523.77,
      "change": 1.69
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24800.05,
      "change": 1.31
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7404.2,
      "change": 0.81
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3548.47,
      "change": -1.08
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3629.33,
      "change": 0.04,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 87.14,
      "change": 0.84,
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
    "300308": -0.15,
    "300502": 0.55,
    "688498": 0.85,
    "688256": 1.76,
    "002384": 1.58,
    "300476": 3.99,
    "002463": 3.69,
    "300394": 1.94,
    "688019": 1.05,
    "603929": 2.44,
    "603308": 3.06,
    "688041": 5.95,
    "688361": 5.92,
    "600183": 5.84,
    "002371": 0.32,
    "002916": 10.0,
    "002475": -0.64,
    "688205": -1.58,
    "600330": 2.41
  }
};
