// Lokasi: app/api/product/route.ts
import axios from "axios";
import { NextResponse, NextRequest } from "next/server";

const BASE_URL = "http://localhost:8001/api/web/v1/product";

// --- Fungsi untuk GET (Mengambil detail satu produk) ---
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  try {
    const response = await axios.get(BASE_URL, { params: searchParams });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal mengambil detail produk" },
      { status: 500 }
    );
  }
}

// --- Fungsi untuk POST (Membuat produk baru) ---
export async function POST(request: NextRequest) {
  try {
    const body = await request.json(); // Mengambil data dari body request
    const response = await axios.post(BASE_URL, body);
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal membuat produk" },
      { status: 500 }
    );
  }
}

// --- Fungsi untuk PUT (Mengedit produk) ---
export async function PUT(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  try {
    const body = await request.json();
    const response = await axios.put(BASE_URL, body, { params: searchParams });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { message: "Gagal mengedit produk" },
      { status: 500 }
    );
  }
}
