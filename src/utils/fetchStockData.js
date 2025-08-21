import 'dotenv/config';

import fetch from 'node-fetch';

const tickersArr = ['META'];
const dates = {
    endDate: new Date().toISOString().split('T')[0],
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
};

const fetchStockData = async (tickers) => {
  try {
    const stockDataPromises = tickers.map(async (ticker) => {
      const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${dates.startDate}/${dates.endDate}?apiKey=${process.env.POLYGON_API_KEY}`
      const res = await fetch(url);
      if (res.status === 200) {
        const data = await res.json();
        delete data.request_id;
        return await data;
      };
      console.log(`[error]: get data of code:::`, ticker); 
      return null; 
    });

    const stockData = await Promise.all(stockDataPromises);
    return stockData.filter(data => data !== null);
  
  } catch (error) {
    console.log(`[error]: fetchstockdata err:::`, error);
    return [];
  }
}

const main = async () => {
  console.log(`run main`);
  const stockData = await fetchStockData(tickersArr);
  console.log(`[cmt] utils.fetchstockdata.STOCKDATA:::`, stockData);
}

main();
