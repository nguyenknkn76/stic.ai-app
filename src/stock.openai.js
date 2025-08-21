import 'dotenv/config';

import  OpenAI from 'openai';
import fetch from 'node-fetch';


const tickersArr = ['META', 'GOOG', 'TSLA'];

const dates = {
    endDate: new Date().toISOString().split('T')[0],
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
};

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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
  const msgs = [
    {
      role: 'system',
      content: 'you are a trading guru. given data on share prices over the past 3 days, write a report of no omre than 150 words describing the stock perfomance and recommending whether to buy, hold or sell.'
    },
    {
      role: 'user',
      content: `${data}` // can use `few shot` example to train model ### example ###
    }
  ];

  try {
    const res = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: msgs,
      temperature: 0.5, // range [0, 2], default: 1
      stop: [`3.`], // stop sequence
    });
    return res.choices[0].message.content;
  } catch (error){
    console.log(`[error]: fetch report error`);
  }
}

const generateStockReport = async () => {
  // enter stock-code here
  const stockData = await fetchStockData(tickersArr);
  console.log('stock data:::::', stockData);
  if (stockData.length > 0) {
    const report = await fetchReport(stockData.join('\n'));
    console.log (report);
  }
  else console.log(`\nDon't have any data for creating report.`)
}

generateStockReport();