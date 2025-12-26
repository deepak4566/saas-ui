import "server-only";
import { createQueryClient } from "@shared/lib/query-client";
import { apiClient } from "./api-client";
import { cache } from "react";

export const getServerQueryClient = cache(createQueryClient);

export const getServerApiClient = async () => {
	return apiClient;
};
