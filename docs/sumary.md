# Build AI Apps

**course**: Build AI Apps with ChatGPT, Dall-E, and GPT-4

## Intro

- working flow: `company's stock code` ⇒`stock price data api` ⇒ `openai` ⇒`the report`
- main content
![alt text](image.png)
- how open ai api work?
  - 3 components:
    - model
    - msg arr: instructions, user's input
    - options
- openai dependency
  - `npm i openai`

**some problemsa about openai api**
- snap shot (open ai api)
- compare **gpt 4 turbo** and gpt 4
- context length / how many tokens model can handle
- trainging data cutoff date
- memory

- **tokens** (~ not characters)
  - cost credit
  - tokens need processing
  - **keep tokens low save time and money**
⇒max token setting: limit tokens model output, unlimit ur input
> note:
> - default ouput: inf ~ stop-condition: stop generate
> - using max_token output: be limited ~ stop-condition: length

- **playground**
- **temperature**: control how daring output is?
  - lower temperature: stable + consitancy + safety 
  - higher temperature: creative but dangerous
  - range [0, 2] <default temperature = 1>

- **the "few shot" approach**
  - few shot vs `one shot`
  - pros: more control structure of output 
  - cons: more expensive, less performant 

- **stop sequence**
  - reason model stops producing: finished what it wanted to do, ran out of tokens

- **frequency and presence penalties**
  - presence penalty: 
    - range: [-2, 2], default: 0
    - use case: **flex** b/c high presence = AI will introduce larger topic fields ⇒longer output ⇒more expensive
  - frequency:
    - focus in questions and topics ⇒shorter output ⇒cheaper (i think **SHOULD use** this one)
   

## Createing images with DALL-E.3 API

