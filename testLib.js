import YahooFinance from "yahoo-finance2";

const yahooFinance = new YahooFinance();

const quote = await yahooFinance.quote("AAPL");
const { regularMarketPrice, longName, dividendYield } = quote;

let displayDividend;
if (dividendYield == undefined) {
  displayDividend = "ไม่จ่ายปันผล";
} else {
  displayDividend = `จ่ายปันผล ${dividendYield}% ต่อปี`;
}

console.log(
  `ชื่อเต็มของบริษัท ${longName} ราคาหุ้น ณ ปัจจุบัน: ${regularMarketPrice} ${displayDividend}`
);
