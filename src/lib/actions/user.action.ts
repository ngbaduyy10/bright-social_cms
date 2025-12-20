"use server";

import { fetchApiWithAuth } from "@/utils/api";
import { ApiResponse } from "@/dto/apiResponse.dto";

export async function activateUser(id: string): Promise<ApiResponse<unknown>> {
  try {
    const response: ApiResponse<unknown> = await fetchApiWithAuth(
      `/user/${id}/active`,
      {
        method: "PATCH",
        cache: "no-store",
      }
    );

    return response;
  } catch (error) {
    console.error("Error activating user:", error);
    return {
      success: false,
      statusCode: 500,
      message: error instanceof Error ? error.message : "Failed to activate user",
      data: null,
    };
  }
}

export async function deactivateUser(id: string): Promise<ApiResponse<unknown>> {
  try {
    const response: ApiResponse<unknown> = await fetchApiWithAuth(
      `/user/${id}/inactive`,
      {
        method: "PATCH",
        cache: "no-store",
      }
    );

    return response;
  } catch (error) {
    console.error("Error deactivating user:", error);
    return {
      success: false,
      statusCode: 500,
      message: error instanceof Error ? error.message : "Failed to deactivate user",
      data: null,
    };
  }
}
