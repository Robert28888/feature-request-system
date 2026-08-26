import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "You must be logged in to vote." },
      { status: 401 }
    );
  }

  const { id } = await params;
  const requestId = Number(id);

  if (Number.isNaN(requestId)) {
    return NextResponse.json(
      { error: "Invalid feature request." },
      { status: 400 }
    );
  }

  const featureRequest = await prisma.featureRequest.findUnique({
    where: {
      id: requestId,
    },
  });

  if (!featureRequest) {
    return NextResponse.json(
      { error: "Feature request not found." },
      { status: 404 }
    );
  }

  const existingVote = await prisma.vote.findUnique({
    where: {
      userId_requestId: {
        userId: session.user.id,
        requestId,
      },
    },
  });

  if (existingVote) {
    await prisma.vote.delete({
      where: {
        id: existingVote.id,
      },
    });

    return NextResponse.json({
      voted: false,
    });
  }

  await prisma.vote.create({
    data: {
      userId: session.user.id,
      requestId,
    },
  });

  return NextResponse.json({
    voted: true,
  });
}
