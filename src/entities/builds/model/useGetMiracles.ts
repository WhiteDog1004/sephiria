import { useQuery } from "@tanstack/react-query";
import { getMiracleDatas } from "../../miracle/api/getMiracleDatas";

export const useGetMiracles = () => {
	return useQuery({
		queryKey: ["miracles", "builds", "list"],
		queryFn: () => getMiracleDatas(),
		staleTime: Infinity,
		gcTime: Infinity,
	});
};
