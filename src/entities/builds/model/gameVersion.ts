const GAME_VERSION_PATTERN = /^(\d+)\.(\d+)\.(\d+)$/;

export const getCurrentGameVersion = () =>
	process.env.NEXT_PUBLIC_GAME_VERSION?.trim() || "0.0.0";

export const isCurrentGameVersionFamily = (version: string) => {
	const currentVersionMatch = getCurrentGameVersion().match(GAME_VERSION_PATTERN);
	const versionMatch = version.match(GAME_VERSION_PATTERN);

	return Boolean(
		currentVersionMatch &&
		versionMatch &&
		currentVersionMatch[1] === versionMatch[1] &&
		currentVersionMatch[2] === versionMatch[2],
	);
};

export const getCurrentGameVersionFamilyPattern = () => {
	const match = getCurrentGameVersion().match(GAME_VERSION_PATTERN);
	return match ? `${match[1]}.${match[2]}.%` : `${getCurrentGameVersion()}%`;
};

export const getCurrentGameVersionFamilyLabel = () => {
	const match = getCurrentGameVersion().match(GAME_VERSION_PATTERN);
	return match ? `${match[1]}.${match[2]}.*` : getCurrentGameVersion();
};
