import { NextRequest, NextResponse } from "next/server";
import { userLimit } from "@/utils/constant";
import { fetchApi } from "@/utils/api";
import { ApiResponse } from "@/dto/apiResponse.dto";
import Admin from "@/models/admin";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const params = new URLSearchParams();
    const keyword = searchParams.get('keyword');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || userLimit.toString();
    
    if (keyword) params.append('keyword', keyword);
    params.append('page', page);
    params.append('limit', limit);

    const response: ApiResponse<Admin[]> = await fetchApi(
      `/admin?${params.toString()}`,
      {
        method: 'GET',
        cache: 'no-store',
      }
    );

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching admins:', error);
    return NextResponse.json({ error: 'Failed to fetch admins' }, { status: 500 });
  }
}

