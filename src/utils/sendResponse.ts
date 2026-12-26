import type { ServerResponse } from "http";

export const sendResponse = (
  res: ServerResponse,
  success: boolean,
  statusCode: number,
  message: string,
  data?: any,
) => {
  //response er JSON create kora
  //2:15
  const response = {
    success,
    message,
    data,
  };
  res.writeHead(statusCode, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      message: "product retrive succesfully",
      data: products,
    }),
  );
};
