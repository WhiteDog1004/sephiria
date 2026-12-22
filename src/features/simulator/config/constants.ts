export const TIER_DATA = [
	{ value: "all", label: "등급 전체" },
	{ value: "common", label: "일반" },
	{ value: "advanced", label: "고급" },
	{ value: "rare", label: "희귀" },
	{ value: "legend", label: "전설" },
	{ value: "eternity", label: "영원" },
	{ value: "solid", label: "결속" },
];

export const getTierLabel = (tier: string) =>
	TIER_DATA.find((item) => item.value === tier)?.label ?? tier;

export const TABS_LIST = [
	{
		value: "slabs",
		label: "석판",
	},
	{
		value: "artifact",
		label: "아티팩트",
	},
];

export const EFFECT_LABELS: Record<string, string> = {
	yinggalbul: "잉걸불",
	ice_weapon: "얼음무구",
	glacier: "빙하",
	magic_engineering: "마법공학",
	shadow: "그림자",
	guardian: "수호",
	spring_song: "바람노래",
	mystery: "신비",
	planet: "행성",
	colleague: "동료",
	precision: "정밀",
	extrium: "먹구름",
	firmness: "견고",
	lake: "호수",
	sun_sword: "태양검",
	academy: "아카데미",
	curse: "저주",
	bargaining: "교섭",
	element: "원소",
	alchemy: "연금술",
};

export const NO_COMBO_FILTER_VALUE = "none";

export const ARTIFACT_COMBO_FILTERS = [
	{ value: "all", label: "콤보 전체" },
	{ value: NO_COMBO_FILTER_VALUE, label: "콤보없음" },
	...Object.entries(EFFECT_LABELS).map(([value, label]) => ({ value, label })),
];

export const matchesArtifactCombo = (
	sets: string[] | undefined,
	selectedCombo: string,
) => {
	if (selectedCombo === "all") return true;
	if (selectedCombo === NO_COMBO_FILTER_VALUE) return !sets?.length;

	return sets?.includes(selectedCombo) ?? false;
};
