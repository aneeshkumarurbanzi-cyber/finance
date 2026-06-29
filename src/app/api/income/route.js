import db from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM income ORDER BY id DESC"
    );

    return NextResponse.json(rows);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: error.message
      },
      {
        status: 500
      }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      client,
      category,
      method,
      amount,
      status,
      date,
    } = body;

    await db.query(
      `
      INSERT INTO income
      (client, category, method, amount, status, date)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        client,
        category,
        method,
        amount,
        status,
        date,
      ]
    );

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: error.message
      },
      {
        status: 500
      }
    );
  }
}