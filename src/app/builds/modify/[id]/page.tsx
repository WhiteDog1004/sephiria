import type { Metadata } from "next";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import NotFound from "@/src/app/not-found";
import { isAdminUser } from "@/src/entities/admin";
import { getBuildDetail } from "@/src/entities/build-detail/api/getBuildDetail";
import { AddBuildClientPage } from "@/src/modules/add-build";
import { SITE_METADATA } from "@/src/shared";

export const metadata: Metadata = {
	...SITE_METADATA.builds,
	robots: {
		index: false,
		follow: false,
	},
};

const BuildModifyPage = async ({
	params,
}: {
	params: Promise<{ id: string }>;
}) => {
	const { id } = await params;
	const { data } = await getBuildDetail({ id });
	if (!data) return <NotFound />;

	const supabase = await createServerSupabaseClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return <NotFound />;

	const isOwner = data.writer.uuid === user.id;
	if (!isOwner && !(await isAdminUser(user.id))) return <NotFound />;

	return <AddBuildClientPage modify={data} />;
};

export default BuildModifyPage;
