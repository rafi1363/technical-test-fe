// Lokasi: app/api/products/route.ts
import axios from "axios";
import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const headersList = headers();
    const authToken = headersList.get("Authorization");

    const response = await axios.get(
      "http://localhost:8001/api/web/v1/products",
      {
        params: searchParams,
        headers: {
          Authorization: authToken, // <-- 4. Teruskan token ke backend
        },
      }
    );
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
