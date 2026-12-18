import { NRTClient } from "@thenoughtyfox/noughty-tours-web-sdk";

import { getNoughtyToken } from "./auth";

export const client = new NRTClient({
  baseURL: "https://api.staging.noughtyreality.com/tours",
  getToken: getNoughtyToken // see Authentication
});
