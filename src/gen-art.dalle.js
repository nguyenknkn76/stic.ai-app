import 'dotenv/config';
import OpenAI from "openai";
import fs from 'fs';
import path from 'path';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const outputDir = `src/images`;

const generateImage = async (prompt) => {
  try {
    const res = await openai.images.generate({
      model: 'dall-e-2', // default: dall-e-2
      prompt: prompt, // required
      n: 1, 
      size: '256x256', // default: 1024 x 1024
      // style: 'natural', // default: vivid
      response_format: 'b64_json' // default: url
    });
    const b64Json = res.data[0].b64_json;
    const imageBuffer = Buffer.from(b64Json, 'base64');
    
    const fileName = `output-${Date.now()}.png`;
    const filePath = path.join(outputDir, fileName);
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);
    fs.writeFileSync(filePath, imageBuffer);
    
    console.log(`[msg] generate image success in: ${filePath}`);
  } catch (error) {
    console.log(`[error]: generateImage error:::`, error)
  }
}

const prompts = [
  `An anime couple sitting on a grassy hill at night, holding hands and gazing up at a vibrant, brilliantly detailed Milky Way galaxy stretching across the sky, glowing with purple and blue nebulas, shooting stars streak gently in the background, soft Ghibli style, peaceful and romantic atmosphere.`,
  `Dynamic anime action scene of a young female astronaut in a sleek white spacesuit, floating in zero gravity outside her small spaceship, reaching her hand out towards the swirling core of the Milky Way, awe and wonder on her face, sci-fi anime style, vibrant lens flare, detailed spacecraft.`,
  `A lone anime boy standing at the end of a glowing neon pier overlooking a calm, reflective ocean, the entire Milky Way galaxy is perfectly mirrored on the water's surface, creating an infinite starfield, melancholic and serene mood, modern anime aesthetic, sharp lines.`,
  `An enormous, ethereal spirit dragon with scales made of constellations soaring through the cosmos, its body weaving through the star clouds of the Milky Way, a small shrine visible on its back, epic fantasy anime style, Makoto Shinkai-inspired lighting and colors.`,
  `A futuristic cyberpunk city with towering holographic skyscrapers, a young character with cybernetic implants standing on a rooftop looking up, the natural Milky Way is a rare and beautiful sight breaking through the city's light pollution, contrasting nature and technology, Blade Runner anime style.`
];

generateImage(prompts[3]);

