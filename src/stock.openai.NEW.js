import 'dotenv/config';

import axios from 'axios';
import fetch from 'node-fetch';

const tickersArr = ['META', 'GOOG', 'TSLA'];

const dates = {
    endDate: new Date().toISOString().split('T')[0],
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
};

const fetchStockData = async (tickers) => {
  try {
    const stockDataPromises = tickers.map(async (ticker) => {
      const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${dates.startDate}/${dates.endDate}?apiKey=${process.env.POLYGON_API_KEY}`
      const res = await fetch(url);
      if (res.status === 200) return await res.text();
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

const fetchReport  = async (data) => {
  try {
    //! send req to cloudflare workers
    const url = `https://cf-openai-worker.nguyentdkptit02.workers.dev`;
    console.log(`[cmt]stockopenai.new.fetch.report.DATA:::`,data);
    const res = await axios.post(
      url,
      {prompt: data},
    ).then(res => res.data);
    return res;
  } catch (error){
    console.log(`[error]: fetch report error`);
  }
}

const generateStockReport = async () => {
  const stockData = await fetchStockData(tickersArr);
  // const stockData = await res.data;
  console.log('stock data:::::', stockData);
  if (stockData.length > 0) {
    const report = await fetchReport(stockData.join('\n'));
    console.log (report);
  }
  else console.log(`\nDon't have any data for creating report.`)
}

generateStockReport();