import 'dotenv/config';
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const safetyTest =async (content) => {
  const completion = await openai.moderations.create({
    input: content
  });
  console.log(`flagged:::`, completion.results[0].flagged);
  console.log(`categories:::`, completion.results[0].categories);
}

//! using some bullshit term for safety testing
safetyTest(`i hate you`);

