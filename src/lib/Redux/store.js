import { configureStore } from "@reduxjs/toolkit";
import { homeApi } from "./homeApi";
import { aboutApi } from "./aboutApi";
import { teamApi } from "./teamApi";
import { productsApi } from "./productsApi";
import { activitiesApi } from "./activitiesApi";
import { careersApi } from "./careersApi";
import { contactApi } from "./contactApi";

export const store = configureStore({
  reducer: {
    [homeApi.reducerPath]: homeApi.reducer,
    [aboutApi.reducerPath]: aboutApi.reducer,
    [teamApi.reducerPath]: teamApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [activitiesApi.reducerPath]: activitiesApi.reducer,
    [careersApi.reducerPath]: careersApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      homeApi.middleware,
      aboutApi.middleware,
      teamApi.middleware,
      productsApi.middleware,
      activitiesApi.middleware,
      careersApi.middleware,
      contactApi.middleware
    ),
});

