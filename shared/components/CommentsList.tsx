"use client";

import { H5 } from "@/shared/components/atoms/Typography";
import Comment from "@/shared/components/Comment";
import ScrollXAreaWithBtns from "@/shared/components/ScrollXAreaWithBtns";
import { PropsWithClassName } from "@/shared/types";
import { CommentWithUser } from "../types/db";

export default function CommentsList({
  className,
  fetchedComments,
}: PropsWithClassName & { fetchedComments: CommentWithUser[] }) {
  return (
    <ScrollXAreaWithBtns
      className={className}
      header={
        <H5 className="flex gap-2">
          رضایت شما
          <br />
          ارزشمند ترین دارایی ماست
        </H5>
      }
    >
      {fetchedComments.map((comment) => (
        <Comment key={comment.id} comment={comment} />
      ))}
      {/* {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <Comment key={i} />
      ))} */}
    </ScrollXAreaWithBtns>
  );
}
