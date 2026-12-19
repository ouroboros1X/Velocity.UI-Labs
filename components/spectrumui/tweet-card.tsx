"use client"

import * as React from "react"
import { BadgeCheck, Heart, MessageCircle, Repeat2 } from "lucide-react"

export interface TweetCardProps extends React.HTMLAttributes<HTMLElement> {
  authorName: string
  handle: string
  avatarInitials?: string
  verified?: boolean
  timestamp?: string
  body: string
  media?: React.ReactNode
  likes?: number
  reposts?: number
  replies?: number
}

/** Interactive social post embed card with verified badge, optional media preview and live like/repost toggles. */
export function TweetCard({
  authorName,
  handle,
  avatarInitials = "VL",
  verified = true,
  timestamp = "2h",
  body,
  media,
  likes = 128,
  reposts = 24,
  replies = 11,
  className,
  ...props
}: TweetCardProps) {
  const [liked, setLiked] = React.useState(false)
  const [reposted, setReposted] = React.useState(false)

  return (
    <article
      className={[
        "w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-purple-600 text-xs font-bold text-white">
            {avatarInitials}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{authorName}</span>
              {verified ? <BadgeCheck className="size-3.5 text-sky-500" /> : null}
            </div>
            <p className="text-[11px] text-neutral-500">
              @{handle} · {timestamp}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-neutral-800 dark:text-neutral-200">{body}</p>

      {media ? (
        <div className="mt-3 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">{media}</div>
      ) : null}

      <div className="mt-3 flex items-center gap-5 text-[11px] text-neutral-500">
        <span className="inline-flex items-center gap-1">
          <MessageCircle className="size-3.5" />
          {replies}
        </span>
        <button
          type="button"
          onClick={() => setReposted((r) => !r)}
          className={`inline-flex items-center gap-1 transition ${reposted ? "text-emerald-500" : "hover:text-emerald-500"}`}
        >
          <Repeat2 className="size-3.5" />
          {reposts + (reposted ? 1 : 0)}
        </button>
        <button
          type="button"
          onClick={() => setLiked((l) => !l)}
          className={`inline-flex items-center gap-1 transition ${liked ? "text-rose-500" : "hover:text-rose-500"}`}
        >
          <Heart className={`size-3.5 ${liked ? "fill-current" : ""}`} />
          {likes + (liked ? 1 : 0)}
        </button>
      </div>
    </article>
  )
}
