import express from 'express';
import { OpenAI } from 'openai';
import 'dotenv/config';

const app = express();
app.use(express.json());

// require('dotenv').config();

const PORT = process.env.PORT || 3002;

const openai = new OpenAI({
  // dangerouslyAllowBrowser: true,
  apiKey: process.env.OPENAI_API_KEY,
});

const messages = [
  {"role": "system", "content": "You are a helpful general knowledge expert."},
  {"role": "user", "content": "What is the solar system?"}
]

const res = await openai.chat.completions.create({
  model: "gpt-4", // gpt-4, ...
  messages: messages,
  max_tokens: 16, // default: inf
});

console.log(`[RESULT]:::`, res.choices[0].message);

