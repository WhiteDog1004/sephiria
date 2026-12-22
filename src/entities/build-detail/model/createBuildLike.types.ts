export type BuildLikeStatus = {
	liked: boolean;
};

export type BuildLikeResponse = {
	postUuid: string;
	userId: string;
	postLike: number;
};
