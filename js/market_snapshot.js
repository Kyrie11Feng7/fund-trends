// 市场快照：全球指数 / 宏观 / A股持仓个股真实涨跌幅
// 数据源：腾讯财经行情快照（实时）；数据日期：2026-12-22
// 由 fetch_market_snapshot.py 生成，接入 GitHub Actions 每日自动刷新。
window.MARKET_SNAPSHOT = {
  "date": "2026-12-22",
  "source": "腾讯财经行情快照（实时）",
  "indices": [
    {
      "key": "ndx",
      "name": "纳斯达克100",
      "code": "usNDX",
      "value": 27458.53,
      "change": -1.57
    },
    {
      "key": "ixic",
      "name": "纳斯达克综合",
      "code": "usIXIC",
      "value": 24704.88,
      "change": -1.25
    },
    {
      "key": "spx",
      "name": "标普500",
      "code": "usINX",
      "value": 7306.86,
      "change": -0.58
    },
    {
      "key": "hstech",
      "name": "恒生科技",
      "code": "hkHSTECH",
      "value": 3545.74,
      "change": -2.66
    },
    {
      "key": "gold",
      "name": "伦敦金",
      "code": "hf_GC",
      "value": 3622.65,
      "change": -0.36,
      "unit": "/oz"
    },
    {
      "key": "oil",
      "name": "WTI原油",
      "code": "hf_CL",
      "value": 84.6,
      "change": 3.59,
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
    "300308": -9.91,
    "300502": -11.06,
    "688498": -11.71,
    "688256": -1.79,
    "002384": -8.4,
    "300476": -6.38,
    "002463": -9.5,
    "300394": -10.15,
    "688019": -5.27,
    "603929": -8.01,
    "603308": -2.74,
    "688041": -4.28,
    "688361": -8.02,
    "600183": -8.2,
    "002371": -4.53,
    "002916": -10.0,
    "002475": -2.09,
    "688205": -0.69,
    "600330": -6.41
  }
};
