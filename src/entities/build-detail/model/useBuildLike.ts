import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createBuildLike,
	deleteBuildLike,
	getBuildLikeStatus,
} from "../api/createBuileLike";

interface UseBuildLikeProps {
	postUuid: string;
	userId?: string;
	initialLiked?: boolean;
	onLikeCountChange: (postLike: number) => void;
}

export const useBuildLike = ({
	postUuid,
	userId,
	initialLiked,
	onLikeCountChange,
}: UseBuildLikeProps) => {
	const queryClient = useQueryClient();
	// 서버는 세션으로 사용자를 확인하고, userId는 사용자별 캐시 구분에만 쓴다.
	const queryKey = ["build-like", postUuid, userId ?? ""];

	const { data: likeStatus, isLoading } = useQuery({
		queryKey,
		queryFn: () => getBuildLikeStatus(postUuid),
		enabled: Boolean(userId),
		initialData:
			initialLiked === undefined ? undefined : { liked: initialLiked },
		staleTime: initialLiked === undefined ? 0 : 1000 * 60 * 60,
	});
	const isLiked = Boolean(likeStatus?.liked);

	const { mutate, isPending: isMutating } = useMutation({
		mutationFn: (nextLiked: boolean) =>
			nextLiked ? createBuildLike(postUuid) : deleteBuildLike(postUuid),
		onSuccess: ({ postLike }, nextLiked) => {
			queryClient.setQueryData(queryKey, { liked: nextLiked });
			onLikeCountChange(postLike);
		},
	});

	return {
		isLiked,
		isPending: isLoading || isMutating,
		toggleLike: () => mutate(!isLiked),
	};
};
