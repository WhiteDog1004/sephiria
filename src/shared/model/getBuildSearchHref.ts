import { SITEMAP } from "@/src/shared/config/sitemap";

export type BuildSearchKey =
	| "costume"
	| "weapon"
	| "miracle"
	| "combo"
	| "artifacts"
	| "writerUuid";

export const getBuildSearchHref = (key: BuildSearchKey, value: string) => {
	const params = new URLSearchParams({
		page: "1",
		like: "desc",
		latest: "false",
		[key]: value,
	});

	return `${SITEMAP.BUILDS}?${params.toString()}`;
};
