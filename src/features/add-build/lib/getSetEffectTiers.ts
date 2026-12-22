import { SETS_EFFECT_COUNT_LABEL } from "../config/getSetsEffect";

export const getSetEffectTiers = (key: string) => {
	const setEffects = SETS_EFFECT_COUNT_LABEL[key];
	if (!setEffects) {
		return { tiers: [], min: 0, max: 0 };
	}

	const tiers = Object.keys(setEffects)
		.map(Number)
		.sort((a, b) => a - b);

	return {
		tiers,
		min: tiers[0] || 0,
		max: tiers[tiers.length - 1] || 0,
	};
};
