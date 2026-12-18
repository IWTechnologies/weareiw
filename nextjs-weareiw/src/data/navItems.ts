export interface NavSubItem {
    label: string
    href: string
    isExternal?: boolean
}

export interface NavItem {
    label: string
    href: string
    submenu?: NavSubItem[]
    isExternal?: boolean
}


export const navItems: NavItem[] = [
    {
        label: "Products",
        href: "/products",
        submenu: [
            { label: "Partners", href: "/products#partners" },
            { label: "Featured POS Solutions", href: "/products#pos" },
            { label: "POS Hardware Buyback & Trade-In", href: "/products/buy-back" },
        ],
    },
    {
        label: "Services",
        href: "/services",
        submenu: [
            { label: "Procurement", href: "/services/procurement" },
            { label: "Deployment", href: "/services/deployment" },
            { label: "Low Voltage Cabling", href: "/services/low-voltage" },
            { label: "Maintenance", href: "/services/maintenance" },
            { label: "Disposition", href: "/services/disposition" },
        ],
    },
    {
        label: "About",
        href: "/about",
        submenu: [
            { label: "Our Story", href: "/about/our-story" },
            { label: "Our People", href: "/about#our-people" },
            { label: "Our Partners", href: "/about#our-partners" },
            { label: "Our Commitment", href: "/about#our-commitment" },
            { label: "Open Positions", href: "/about#open-positions" },
        ],
    },
    {
        label: "Resources",
        href: "/resources",
        submenu: [
            { label: "Blog", href: "/resources/blog" },
            { label: "News", href: "/resources/news" },
        ],
    },
    {
        label: "FAQ",
        href: "/faq",
    },
    {
        label: "Shop",
        href: "https://shop.weareiw.com/",
        isExternal: true,
    },
    {
        label: "Careers",
        href: "/careers",
    },
]