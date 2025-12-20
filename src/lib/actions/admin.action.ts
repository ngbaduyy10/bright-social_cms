"use server";

import { fetchApiWithAuth } from "@/utils/api";
import { ApiResponse } from "@/dto/apiResponse.dto";
import { CreateAdminFormData } from "@/utils/zod";

export async function createAdmin(data: CreateAdminFormData): Promise<ApiResponse<unknown>> {
  try {
    const response: ApiResponse<unknown> = await fetchApiWithAuth(
      `/admin`,
      {
        method: "POST",
        body: data as unknown as Record<string, unknown>,
        cache: "no-store",
      }
    );

    return response;
  } catch (error) {
    console.error("Error creating admin:", error);
    return {
      success: false,
      statusCode: 500,
      message: error instanceof Error ? error.message : "Failed to create admin",
      data: null,
    };
  }
}

export async function activateAdmin(id: string): Promise<ApiResponse<unknown>> {
  try {
    const response: ApiResponse<unknown> = await fetchApiWithAuth(
      `/admin/${id}/active`,
      {
        method: "PATCH",
        cache: "no-store",
      }
    );

    return response;
  } catch (error) {
    console.error("Error activating admin:", error);
    return {
      success: false,
      statusCode: 500,
      message: error instanceof Error ? error.message : "Failed to activate admin",
      data: null,
    };
  }
}

export async function deactivateAdmin(id: string): Promise<ApiResponse<unknown>> {
  try {
    const response: ApiResponse<unknown> = await fetchApiWithAuth(
      `/admin/${id}/inactive`,
      {
        method: "PATCH",
        cache: "no-store",
      }
    );

    return response;
  } catch (error) {
    console.error("Error deactivating admin:", error);
    return {
      success: false,
      statusCode: 500,
      message: error instanceof Error ? error.message : "Failed to deactivate admin",
      data: null,
    };
  }
}
