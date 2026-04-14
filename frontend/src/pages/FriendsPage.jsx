import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";
import FriendCard from "../components/FriendCard";
import PageLoader from "../components/PageLoader";

const FriendsPage = () => {
  const { data: friends, isLoading, isError } = useQuery({
    queryKey: ["friends"], // unique cache key
    queryFn: async () => {
      const res = await axiosInstance.get("/users/friends"); 
      return res.data;
    },
    staleTime: 0,          // always refetch when page loads
    refetchOnMount: true,  // ✅ ensures fresh data when you open the page
    refetchOnWindowFocus: false,
  });

  if (isLoading) return <PageLoader />;
  if (isError) return <div className="p-6 text-error">Failed to load friends.</div>;

  return (
    <div className="p-6 h-full overflow-y-auto">
      <h1 className="text-2xl font-bold mb-6">Friends</h1>
      {friends?.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {friends.map((friend) => (
            <FriendCard key={friend._id} friend={friend} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <p className="text-lg font-medium text-base-content/70">
            You don’t have any friends yet.
          </p>
          <p className="text-sm text-base-content/50">
            Start connecting to see them here.
          </p>
        </div>
      )}
    </div>
  );
};

export default FriendsPage;