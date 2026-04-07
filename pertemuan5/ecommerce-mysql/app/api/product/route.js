import { query } from "@/app/api/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
    const rows = await query("SELECT * FROM products ORDER BY id DESC");
    return NextResponse.json(rows);
}
