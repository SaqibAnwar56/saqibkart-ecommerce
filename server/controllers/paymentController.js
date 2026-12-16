import asyncHandler from "express-async-handler";

const getEasypaisaConfig = asyncHandler(async (req, res) => {
  res.json({
    enabled: Boolean(process.env.EASYPAISA_ACCOUNT || process.env.EASYPAISA_MERCHANT_ID),
    account: process.env.EASYPAISA_ACCOUNT || "",
    merchantName: process.env.EASYPAISA_MERCHANT_NAME || "SAQIBKART",
    instructions: process.env.EASYPAISA_INSTRUCTIONS || "Send the exact order amount through your Easypaisa account and enter the transaction/reference number at checkout. Admin verification is required before the order is marked paid.",
    liveGatewayReady: Boolean(process.env.EASYPAISA_MERCHANT_ID && process.env.EASYPAISA_API_KEY),
  });
});
export { getEasypaisaConfig };
