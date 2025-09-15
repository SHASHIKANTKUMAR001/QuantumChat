import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCEhUVPAd9e7-k00wwJ75NNt-NXWHOf8Jk");

async function run(prompt) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const result = await model.generateContent(prompt);
  // console.log(result.response.text());
  return result.response.text();
}

export default run;
