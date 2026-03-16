'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { createPortal } from 'react-dom';
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
	Users,
	Handshake,
	Shield,
	Star,
	Leaf,
	Globe,
	Mic,
	FileText,
	Compass,
	Building2,
	Phone,
} from 'lucide-react';

type LinkItem = {
	title: string;
	href: string;
	icon: LucideIcon;
	description?: string;
};

export function Header() {
	const [open, setOpen] = React.useState(false);
	const scrolled = useScroll(10);
	const pathname = usePathname();

	React.useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	React.useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setOpen(false);
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	return (
		<header
			className={cn('fixed top-0 z-50 w-full border-b border-transparent transition-all duration-300', {
				'bg-background/95 supports-[backdrop-filter]:bg-background/50 border-border backdrop-blur-lg shadow-lg':
					scrolled,
			})}
		>
			<nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-12">
				<div className="flex items-center gap-5">
					<Link href="/" className="hover:opacity-80 transition-opacity">
						<img src="/images/logo.svg" alt="Blueprint Plaza LDN" className="h-10 md:h-12 w-auto object-contain" />
					</Link>
					<NavigationMenu className="hidden lg:flex">
						<NavigationMenuList>
							<NavigationMenuItem>
								<NavigationMenuTrigger className="bg-transparent text-foreground/80 hover:text-foreground">About</NavigationMenuTrigger>
								<NavigationMenuContent>
									<div className="grid w-[560px] grid-cols-[1.5fr_1fr] p-3 gap-3">
										<ul className="space-y-1">
											{aboutLinks.map((item, i) => (
												<li key={i}>
													<ListItem {...item} />
												</li>
											))}
										</ul>
										<div className="border-l border-white/8 pl-3 space-y-1">
											<p className="px-2 pb-1 pt-0.5 text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/60">Legal</p>
											{programmeLinks2.map((item, i) => (
												<NavigationMenuLink
													key={i}
													href={item.href}
													className="flex p-2 hover:bg-white/5 flex-row rounded-lg items-center gap-x-2.5 transition-colors"
													asChild
												>
													<Link href={item.href}>
														<item.icon className="text-muted-foreground size-4 shrink-0" />
														<span className="text-sm font-medium text-foreground/80">{item.title}</span>
													</Link>
												</NavigationMenuLink>
											))}
										</div>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
							<NavigationMenuItem>
								<NavigationMenuTrigger className="bg-transparent text-foreground/80 hover:text-foreground">Charitable Programmes</NavigationMenuTrigger>
								<NavigationMenuContent>
									<ul className="grid w-[340px] gap-1 p-3">
										{programmeLinks.map((item, i) => (
											<li key={i}>
												<ListItem {...item} />
											</li>
										))}
									</ul>
								</NavigationMenuContent>
							</NavigationMenuItem>
							<NavigationMenuLink className="px-4" asChild>
								<Link href="/#studios" className="text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md p-2 transition-colors">
									Services
								</Link>
							</NavigationMenuLink>
							<NavigationMenuLink className="px-4" asChild>
								<Link href="/#studios-showcase" className="text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md p-2 transition-colors">
									Studios
								</Link>
							</NavigationMenuLink>
							<NavigationMenuLink className="px-4" asChild>
								<Link href="/#contact" className="text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md p-2 transition-colors">
									Contact
								</Link>
							</NavigationMenuLink>
						</NavigationMenuList>
					</NavigationMenu>
				</div>
				<div className="hidden items-center gap-2 lg:flex">
					<Button asChild>
						<Link href="/book-online">Book Studio</Link>
					</Button>
				</div>
				<Button
					size="icon"
					variant="outline"
					onClick={() => setOpen(!open)}
					className="lg:hidden"
					aria-expanded={open}
					aria-controls="mobile-menu"
					aria-label="Toggle menu"
				>
					<MenuToggleIcon open={open} className="size-5" duration={300} />
				</Button>
			</nav>
			<MobileMenu open={open} className="flex flex-col justify-between gap-2 overflow-y-auto">
				<NavigationMenu className="max-w-full">
					<div className="flex w-full flex-col gap-y-2">
						<span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">About</span>
						{aboutLinks.map((link) => (
							<MobileListItem key={link.title} {...link} active={pathname === link.href} onClick={() => setOpen(false)} />
						))}
						<span className="text-sm text-muted-foreground font-medium uppercase tracking-wider mt-4">Charitable Programmes</span>
						{programmeLinks.map((link) => (
							<MobileListItem key={link.title} {...link} active={pathname === link.href} onClick={() => setOpen(false)} />
						))}
						<span className="text-sm text-muted-foreground font-medium uppercase tracking-wider mt-4">Legal</span>
						{programmeLinks2.map((link) => (
							<MobileListItem key={link.title} {...link} active={pathname === link.href} onClick={() => setOpen(false)} />
						))}
						<span className="text-sm text-muted-foreground font-medium uppercase tracking-wider mt-4">Explore</span>
						{directLinks.map((link) => (
							<MobileListItem key={link.title} {...link} active={link.href.startsWith('/#') ? pathname === '/' : pathname === link.href} onClick={() => setOpen(false)} />
						))}
					</div>
				</NavigationMenu>
				<div className="flex flex-col gap-2 pt-4">
					<Button className="w-full" asChild>
						<Link href="/book-online" onClick={() => setOpen(false)}>Book Studio</Link>
					</Button>
				</div>
			</MobileMenu>
		</header>
	);
}

type MobileMenuProps = React.ComponentProps<'div'> & {
	open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
	if (!open || typeof window === 'undefined') return null;

	return createPortal(
		<div
			id="mobile-menu"
			className={cn(
				'bg-background/95 supports-[backdrop-filter]:bg-background/50 backdrop-blur-lg',
				'fixed top-16 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y lg:hidden',
			)}
		>
			<div
				data-slot={open ? 'open' : 'closed'}
				className={cn(
					'data-[slot=open]:animate-in data-[slot=open]:zoom-in-97 ease-out',
					'size-full p-4',
					className,
				)}
				{...props}
			>
				{children}
			</div>
		</div>,
		document.body,
	);
}

function ListItem({
	title,
	description,
	icon: Icon,
	className,
	href,
	...props
}: React.ComponentProps<typeof NavigationMenuLink> & LinkItem) {
	return (
		<NavigationMenuLink className={cn('w-full flex flex-row gap-x-3 items-center hover:bg-white/5 focus:bg-white/5 rounded-lg p-2 transition-colors duration-150 outline-none', className)} {...props} asChild>
			<Link href={href}>
				<div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-white/5 border border-white/8 shrink-0">
					<Icon className="text-foreground/70 size-4" />
				</div>
				<div className="flex flex-col items-start justify-center min-w-0">
					<span className="text-sm font-medium text-foreground/90 leading-tight">{title}</span>
					{description && <span className="text-muted-foreground/70 text-xs leading-tight mt-0.5 line-clamp-2">{description}</span>}
				</div>
			</Link>
		</NavigationMenuLink>
	);
}

function MobileListItem({
	title,
	description,
	icon: Icon,
	href,
	active,
	onClick,
}: LinkItem & { active?: boolean; onClick?: () => void }) {
	return (
		<Link
			href={href}
			onClick={onClick}
			className={cn('flex flex-row gap-x-2 hover:bg-accent rounded-sm p-2 items-center', active && 'bg-accent')}
		>
			<div className={cn('bg-background/40 flex aspect-square size-10 items-center justify-center rounded-md border shadow-sm shrink-0', active && 'border-primary/40')}>
				<Icon className={cn('size-4', active ? 'text-primary' : 'text-foreground')} />
			</div>
			<div className="flex flex-col items-start justify-center">
				<span className={cn('font-medium text-sm', active && 'text-primary font-bold')}>{title}</span>
				{description && <span className="text-muted-foreground text-xs">{description}</span>}
			</div>
		</Link>
	);
}

const aboutLinks: LinkItem[] = [
	{
		title: 'Ventures',
		href: '/ventures',
		description: 'Our story, evolution, and community impact',
		icon: Users,
	},
	{
		title: 'Partnerships',
		href: '/partnerships',
		description: 'Collaborations with brands and organisations',
		icon: Handshake,
	},
	{
		title: 'Safeguarding & Policies',
		href: '/safeguarding-and-policies',
		description: 'Our commitment to safety and welfare',
		icon: Shield,
	},
];

const programmeLinks: LinkItem[] = [
	{
		title: 'Ballers Club',
		href: '/ballers-club',
		description: 'Youth sport and mentoring programme',
		icon: Star,
	},
	{
		title: 'Plaza Lab',
		href: '/plaza-lab',
		description: 'Discounted studio time for emerging creators',
		icon: Leaf,
	},
	{
		title: 'Plaza Hub',
		href: '/plaza-hub',
		description: 'Creative media and arts space for young people',
		icon: Globe,
	},
	{
		title: 'Plaza Audio',
		href: '/plaza-audio',
		description: 'Music production and sound engineering',
		icon: Mic,
	},
];

const programmeLinks2: LinkItem[] = [
	{
		title: 'Testimonials',
		href: '/testimonials',
		icon: Star,
	},
	{
		title: 'Privacy Policy',
		href: '/privacy-policy',
		icon: Shield,
	},
	{
		title: 'Terms of Service',
		href: '/terms-of-service',
		icon: FileText,
	},
];

const directLinks: LinkItem[] = [
	{
		title: 'Services',
		href: '/#studios',
		description: 'What we offer',
		icon: Compass,
	},
	{
		title: 'Studios',
		href: '/#studios-showcase',
		description: 'The Blueprint, The Batcave, Metropolis',
		icon: Building2,
	},
	{
		title: 'Contact',
		href: '/#contact',
		description: 'Get in touch with us',
		icon: Phone,
	},
];

function useScroll(threshold: number) {
	const [scrolled, setScrolled] = React.useState(false);

	React.useEffect(() => {
		let rafId: number;
		const onScroll = () => {
			cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(() => {
				setScrolled(window.scrollY > threshold);
			});
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelAnimationFrame(rafId);
		};
	}, [threshold]);

	return scrolled;
}
