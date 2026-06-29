import db from "../../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    console.log("GET called");

    const [rows] = await db.query(
      "SELECT * FROM credit_debt ORDER BY id DESC"
    );

    console.log(rows);

    return NextResponse.json(rows);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    console.log(body);

    await db.query(
      `
      INSERT INTO credit_debt
      (person,type,amount,reason,status,date)
      VALUES (?,?,?,?,?,?)
      `,
      [
        body.person,
        body.type,
        body.amount,
        body.reason,
        body.status,
        body.date,
      ]
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}