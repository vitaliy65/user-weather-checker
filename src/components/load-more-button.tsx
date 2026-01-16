import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchMoreUsers, MAX_USERS_PER_LOAD } from "@/store/slices/User/userSlice";

interface LoadMoreProps {
    scrollDown: () => void
}

export default function LoadMoreUsersButton({ scrollDown }: LoadMoreProps) {
    const dispatch = useAppDispatch();
    const { loading, error } = useAppSelector((state) => state.users);

    const handleLoadMore = () => {
        if (!loading) {
            dispatch(fetchMoreUsers(MAX_USERS_PER_LOAD));
            setTimeout(() => {
                scrollDown();
            }, 200);
        }
    };

    // Only show the button if not loading and there is no error
    if (loading) {
        return (
            <div className="flex justify-center mt-6">
                <button
                    disabled
                    className="px-6 py-2 rounded bg-muted text-foreground opacity-70 cursor-not-allowed border border-border"
                >
                    Loading...
                </button>
            </div>
        );
    }

    if (error) return null;

    return (
        <div className="flex justify-center mt-6">
            <button
                onClick={handleLoadMore}
                className="px-6 py-2 rounded bg-accent text-accent-foreground shadow border border-border hover:bg-accent/80 transition-colors"
                data-testid="load-more-users"
            >
                Load More Users
            </button>
        </div>
    );
}
