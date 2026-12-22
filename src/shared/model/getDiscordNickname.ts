type DiscordUserMetadata = Record<string, unknown>;

const toText = (value: unknown) =>
	typeof value === "string" && value ? value : undefined;

export const getDiscordNickname = (
	metadata: DiscordUserMetadata | undefined,
	fallback = "세피리아 유저",
) => {
	const customClaims = metadata?.custom_claims as
		| DiscordUserMetadata
		| undefined;

	return (
		toText(customClaims?.global_name) ??
		toText(metadata?.full_name) ??
		toText(metadata?.name) ??
		toText(metadata?.preferred_username) ??
		fallback
	);
};
