"use client"
import { UserCard } from "@/components/cards/user-card";
import { ErrorState } from "@/components/error-state";
import { Header } from "@/components/Header";
import LoadMoreUsersButton from "@/components/load-more-button";
import { UserCardSkeleton } from "@/components/skeletons/user-card-skeleton";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { getUsers, MAX_USERS_PER_LOAD } from "@/store/slices/User/userSlice";
import { useEffect, useRef } from "react";

export default function Home() {
  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector(s => s.users);
  const usersContainerRef = useRef(null);

  useEffect(() => {
    if (users.length === 0 && !loading) {
      dispatch(getUsers());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScrollToBottom = () => {
    if (usersContainerRef.current) {
      (usersContainerRef.current as HTMLElement).scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8" ref={usersContainerRef}>
        {error ? (
          <ErrorState message="Failed to load users. Please try again later." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {users.length > 0 && users.map((user) => <UserCard key={user.userId} {...user} />)}
            {loading
              && Array.from({ length: MAX_USERS_PER_LOAD }).map((_, i) => <UserCardSkeleton key={i} />)}
          </div>
        )}
        <LoadMoreUsersButton scrollDown={handleScrollToBottom} />
      </main>
    </div>
  );
}
