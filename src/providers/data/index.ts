// src/data-provider.ts
import simpleRestDataProvider from "@refinedev/simple-rest";
import { fetchWrapper } from "./fetch-wrapper";

export const API_BASE_URL = "http://localhost:5000/api";

export const dataProvider = simpleRestDataProvider(API_BASE_URL, fetchWrapper);
export const liveProvider = undefined;
