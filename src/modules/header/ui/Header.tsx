"use client";

import { Gamepad2, Images, Menu, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAdminStatus } from "@/src/entities/admin/model/useAdminStatus";
import { getCurrentGameVersion } from "@/src/entities/builds/model/gameVersion";
import {
	Avatar,
	AvatarImage,
	Button,
	getDiscordNickname,
	Row,
	Separator,
	Typography,
} from "@/src/shared";
import { SITEMAP } from "@/src/shared/config/sitemap";
import { Box } from "@/src/shared/ui/box";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/src/shared/ui/dropdown-menu";
import { MENU_LIST } from "../config/constants";
import {
	discordLoginHandler,
	discordLogoutHandler,
} from "../model/discordLoginHelper";
import { useSession } from "../model/useUserInfo";
import { CoffeeDonationButton } from "./CoffeeDonationButton";
import { ModeToggle } from "./ModeToggle";

export const Header = () => {
	const router = useRouter();
	const pathname = usePathname();
	const { data } = useSession();
	const { data: adminStatus } = useAdminStatus(data?.user.id);
	const isActive = (path: string) =>
		pathname === path || pathname.startsWith(`${path}/`);

	return (
		<Box className="sticky z-50 top-0 backdrop-blur-md border-b dark:border-white/10 border-black/10 p-4">
			<Box className="justify-between max-w-7xl p-0">
				<Box className="w-max p-0">
					<Row className="items-end gap-2">
						<Image
							onClick={() => router.push(SITEMAP.HOME)}
							width={120}
							height={100}
							src={"/sephiria.webp"}
							alt={"logo"}
							className="cursor-pointer max-w-24 sm:max-w-[120px]"
						/>
						<Typography className="text-gray-600/80" variant="caption">
							v{getCurrentGameVersion()}
						</Typography>
					</Row>
				</Box>
				<Box className="w-max p-0 gap-2">
					<nav
						aria-label="메인 메뉴"
						className="hidden lg:flex items-center gap-1"
					>
						{MENU_LIST.map((list) => (
							<Link
								key={list.label}
								href={list.link}
								aria-current={isActive(list.link) ? "page" : undefined}
								className={cn(
									"whitespace-nowrap text-sm rounded-md px-1.5 py-1 transition-colors",
									isActive(list.link)
										? "text-blue-500 hover:text-blue-500 underline"
										: "text-foreground/80 hover:text-foreground hover:bg-accent/50",
								)}
							>
								{list.label}
							</Link>
						))}
					</nav>
					<CoffeeDonationButton />
					<ModeToggle />
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button type="button" className="flex lg:hidden w-9">
								<Menu />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent className="w-24" align="end">
							<DropdownMenuGroup>
								{MENU_LIST.map((list) => (
									<DropdownMenuItem
										key={list.label}
										onClick={() => router.push(list.link)}
									>
										{list.label}
									</DropdownMenuItem>
								))}
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							{data ? (
								<Row className="gap-2 items-center cursor-pointer">
									<Typography variant="body2" className="hidden sm:flex">
										{getDiscordNickname(data.user.user_metadata)}
									</Typography>
									<Avatar>
										<AvatarImage src={data.user?.user_metadata.avatar_url} />
									</Avatar>
								</Row>
							) : (
								<Avatar className="border">
									<Box className="p-0 justify-center items-center cursor-pointer">
										<Typography>?</Typography>
									</Box>
								</Avatar>
							)}
						</DropdownMenuTrigger>
						<DropdownMenuContent className="w-max py-2" align="end">
							<DropdownMenuGroup>
								{data ? (
									<>
										<DropdownMenuItem
											onClick={() => router.push(SITEMAP.SLAB_PUZZLE)}
										>
											<Gamepad2 className="size-5" />
											미니게임
										</DropdownMenuItem>
										<DropdownMenuItem
											onClick={() => router.push(SITEMAP.MY_PAGE)}
										>
											<UserRound className="size-5" />
											마이페이지
										</DropdownMenuItem>
										{adminStatus?.isAdmin && (
											<DropdownMenuItem
												onClick={() => router.push(SITEMAP.ADMIN_IMAGES)}
											>
												<Images className="size-5" />
												이미지 관리
											</DropdownMenuItem>
										)}
										<DropdownMenuItem onClick={discordLogoutHandler}>
											<Image
												src={"/discord-icon.svg"}
												width={20}
												height={20}
												alt={"discord"}
												className="invert dark:invert-0"
											/>
											로그아웃
										</DropdownMenuItem>
									</>
								) : (
									<>
										<DropdownMenuItem
											onClick={() => router.push(SITEMAP.SLAB_PUZZLE)}
										>
											<Gamepad2 className="size-5" />
											미니게임
										</DropdownMenuItem>
										<DropdownMenuItem onClick={discordLoginHandler}>
											<Image
												src={"/discord-icon.svg"}
												width={20}
												height={20}
												alt={"discord"}
												className="invert dark:invert-0"
											/>
											로그인
										</DropdownMenuItem>
									</>
								)}
							</DropdownMenuGroup>
							<Separator className="my-2" />
							<DropdownMenuItem
								onClick={() => router.push(SITEMAP.PRIVACY)}
								className="whitespace-nowrap"
							>
								개인정보처리방침
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</Box>
			</Box>
		</Box>
	);
};
