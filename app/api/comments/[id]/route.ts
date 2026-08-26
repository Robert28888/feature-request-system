import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "You must be logged in." },
      { status: 401 }
    );
  }

  const { id } = await params;
  const commentId = Number(id);

  if (Number.isNaN(commentId)) {
    return NextResponse.json(
      { error: "Invalid comment ID." },
      { status: 400 }
    );
  }

  const body = await request.json();
  const content = body.content?.trim();

  if (!content) {
    return NextResponse.json(
      { error: "Comment cannot be empty." },
      { status: 400 }
    );
  }

  if (content.length > 1000) {
    return NextResponse.json(
      { error: "Comment is too long." },
      { status: 400 }
    );
  }

  const comment = await prisma.comment.findUnique({
    where: {
      id: commentId,
    },
  });

  if (!comment) {
    return NextResponse.json(
      { error: "Comment not found." },
      { status: 404 }
    );
  }

  // Only the comment owner can edit
  if (comment.userId !== session.user.id) {
    return NextResponse.json(
      { error: "You can only edit your own comments." },
      { status: 403 }
    );
  }

  const updatedComment = await prisma.comment.update({
    where: {
      id: commentId,
    },
    data: {
      content,
    },
  });

  return NextResponse.json(updatedComment);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "You must be logged in." },
      { status: 401 }
    );
  }

  const { id } = await params;
  const commentId = Number(id);

  if (Number.isNaN(commentId)) {
    return NextResponse.json(
      { error: "Invalid comment ID." },
      { status: 400 }
    );
  }

  const comment = await prisma.comment.findUnique({
    where: {
      id: commentId,
    },
  });

  if (!comment) {
    return NextResponse.json(
      { error: "Comment not found." },
      { status: 404 }
    );
  }

  const isOwner = comment.userId === session.user.id;
  const isAdmin = session.user.role === "ADMIN";

  // Owner OR admin can delete
  if (!isOwner && !isAdmin) {
    return NextResponse.json(
      {
        error:
          "You do not have permission to delete this comment.",
      },
      { status: 403 }
    );
  }

  await prisma.comment.delete({
    where: {
      id: commentId,
    },
  });

  return NextResponse.json({
    message: "Comment deleted successfully.",
  });
}
