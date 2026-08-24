import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";


export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json(
      { error: "You must be logged in." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const featureRequest = body.request?.trim();
    const reason = body.reason?.trim();

    if (!featureRequest || !reason) {
      return NextResponse.json(
        { error: "Both fields are required." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found." },
        { status: 401 }
      );
    }

    const savedRequest = await prisma.featureRequest.create({
      data: {
        request: featureRequest,
        reason,
        userId: user.id,
      },
    });

    return NextResponse.json(
      {
        message: "Feature request submitted successfully.",
        featureRequest: savedRequest,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to submit feature request." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const featureRequests = await prisma.featureRequest.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(featureRequests);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to load feature requests." },
      { status: 500 }
    );
  }
}
