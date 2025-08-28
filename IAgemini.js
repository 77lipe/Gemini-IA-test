import { GoogleGenAI } from "@google/genai";
;

const ai = new GoogleGenAI({});

async function main(msgUser) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: msgUser,
  });
  console.log(response.text);
}

await main();

module.exports = {

}