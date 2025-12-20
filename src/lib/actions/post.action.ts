"use server";

import { fetchApiWithAuth } from "@/utils/api";
import { ApiResponse } from "@/dto/apiResponse.dto";

export async function activatePost(id: string): Promise<ApiResponse<unknown>> {
  try {
    const response: ApiResponse<unknown> = await fetchApiWithAuth(
      `/post/${id}/active`,
      {
        method: "PATCH",
        cache: "no-store",
      }
    );

    return response;
  } catch (error) {
    console.error("Error activating post:", error);
    return {
      success: false,
      statusCode: 500,
      message: error instanceof Error ? error.message : "Failed to activate post",
      data: null,
    };
  }
}

export async function deactivatePost(id: string): Promise<ApiResponse<unknown>> {
  try {
    const response: ApiResponse<unknown> = await fetchApiWithAuth(
      `/post/${id}/inactive`,
      {
        method: "PATCH",
        cache: "no-store",
      }
    );

    return response;
  } catch (error) {
    console.error("Error deactivating post:", error);
    return {
      success: false,
      statusCode: 500,
      message: error instanceof Error ? error.message : "Failed to deactivate post",
      data: null,
    };
  }
}
