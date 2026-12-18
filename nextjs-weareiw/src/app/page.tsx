import Link from "next/link";
//import { type SanityDocument } from "next-sanity";
//import { client } from "@/sanity/lib/client";

import Card from "@/components/Card";
import Blurb  from "@/components/Blurb";
import LogoSlider from "@/components/LogoSlider";
import HomeHero from "@/components/HomeHero";

const customerLogos = [
    { src: "/customerLogos/Ace.png", alt: "Ace Hardware logo" },
    { src: "/customerLogos/Aldi.png", alt: "Aldi logo" },
    { src: "/customerLogos/Amazon.png", alt: "Amazon logo" },
    { src: "/customerLogos/AppleBees.png", alt: "AppleBee's logo" },
    { src: "/customerLogos/BathBodyWorks.png", alt: "Bath and Body Works logo" },
    { src: "/customerLogos/Boscovs.png", alt: "Boscov logo" },
    { src: "/customerLogos/Chilis.png", alt: "Chili's logo" },
    { src: "/customerLogos/Cvs.png", alt: "Cvs logo" },
    { src: "/customerLogos/Giant.png", alt: "Giant logo" },
    { src: "/customerLogos/HomeDepot.png", alt: "Home Depot logo" },
    { src: "/customerLogos/InNOut.png", alt: "In-N-Out logo" },
    { src: "/customerLogos/JCPenny.png", alt: "JC Penny logo" },
    { src: "/customerLogos/KnitWell.png", alt: "KnitWell logo" },
    { src: "/customerLogos/Kroger.png", alt: "Kroger logo" },
    { src: "/customerLogos/Macys.png", alt: "Macy's logo" },
    { src: "/customerLogos/McAlistersDeli.png", alt: "McAlister's Deli logo" },
    { src: "/customerLogos/Nordstrom.png", alt: "Nordstrom logo" },
    { src: "/customerLogos/Ollies.jpg", alt: "Ollie's logo" },
    { src: "/customerLogos/Speedway.png", alt: "Speedway logo" },
    { src: "/customerLogos/StopShop.png", alt: "Stop and Shop logo" },
    { src: "/customerLogos/Target2.png", alt: "Target logo" },
    { src: "/customerLogos/VictoriasSecret.png", alt: "Victoria's Secret logo" },
    { src: "/customerLogos/Wegmans.png", alt: "Wegmans logo" },
    { src: "/customerLogos/Wendys.png", alt: "Wendy's logo" },
    { src: "/customerLogos/WholeFoods.png", alt: "Whole Foods logo" },
];

const partnerLogos = [
    { src: "/partnerLogos/Cisco.png", alt: "Cisco logo" },
    { src: "/partnerLogos/Datalogic.png", alt: "Datalogic logo" },
    { src: "/partnerLogos/Dell.png", alt: "Dell logo" },
    { src: "/partnerLogos/Elo.png", alt: "Elo logo" },
    { src: "/partnerLogos/HP.png", alt: "HP logo" },
    { src: "/partnerLogos/Microtouch.png", alt: "Microtouch logo" },
    { src: "/partnerLogos/QSR.png", alt: "QSR Automations logo" },
    { src: "/partnerLogos/Zebra.png", alt: "Zebra logo" },
]

export default function IndexPage() {
  return (
    <div className="">
      <section className="">
        <HomeHero
          link={{
              href: "/#hardware",
              label: "See How We Work",
              variant: "dark",
            }}
        />
      </section>
      
      <section id="hardware"
      className="w-full flex flex-col items-center gap-8">
        <div className="w-[85%] mx-auto mb-15 text-brand-black text-center">
          <h2>
            Start with Hardware. Or Start with Services. We’re Built to Scale with You.
          </h2>
          <h3 className="">
              One partner for both, from the first install to the finall buyback.
            </h3>
        </div>
        <div className="max-w-7xl w-[85%] mx-auto grid grid-cols-1 gap-8 rounded-2xl overflow-hidden shadow-lg">
          <Blurb 
              media={{
                type: "image",
                src: "/hardware-image.webp",
                alt: "View our products card image.",
                width: 700,
                height: 500,
              }}
              text={
                <>
                  <div className="flex flex-col lg:pt-8 gap-2.5">
                    <h3 className="pl-2.5 border-l-4 border-brand-navy text-brand-navy">
                      Hardware that fits into a bigger picture
                    </h3>
                    <p className="font-medium">New and refurbished POS hardware, sourced, staged, and recovered across the full fleet.</p>
                    <p>Buy it new, buy it certified refurbished, or sell us what you're retiring.</p>
                  </div>
                </>
              }
              textColor="text-brand-black"
              bgColor="bg-white"
          />
        </div>
        <div className="max-w-7xl w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card
            text={
              <>
                <h3 className="text-brand-navy">Buy New</h3>
                <p className="">
                  New POS hardware from every major manufacturer, shipped nationwide.
                </p>
              </>
            }
            link={{
              href: "/products#pos",
              label: "Shop Hardware",
              variant: "dark",
              prefetch: false
            }}
          />
          <Card
            text={
              <>
                <h3 className="text-brand-navy">Buy Refurbished</h3>
                <p className="">
                  Certified refurbished terminals and peripherals, up to 60% below new.
                </p>
              </>
            }
            link={{
              href: "/services",
              label: "See Refurbished",
              variant: "dark",
              prefetch: false
            }}
          />
          <Card
            text={
              <>
                <h3 className="text-brand-navy">Buyback & Trade-In</h3>
                <p className="">
                  Sell your used POS hardware for payment, or trade it in for credit toward new or 
                  refurbished, with 10% added.
                </p>
              </>
            }
            link={{
              href: "/products/buy-back",
              label: "Send Your Hardware List",
              variant: "dark",
              prefetch: false
            }}
          />
        </div>

        {/* SERVICES */}
        <div className="max-w-7xl w-[85%] mx-auto grid grid-cols-1 gap-8 rounded-2xl overflow-hidden shadow-lg">
          <Blurb 
              media={{
                type: "image",
                src: "/services-image.webp",
                alt: "Services card image.",
                width: 700,
                height: 500,
              }}
              text={
                <>
                  <div className="flex flex-col lg:pt-8 gap-2.5">
                    <h3 className="pl-2.5 border-l-4 border-brand-navy text-brand-navy">
                      Services built for life after install
                    </h3>
                    <p className="font-medium">Installing POS is straightforward. Keeping it running at scale is where complexity shows up.</p>
                    <p>
                      <span className="font-bold">Procurement</span>, <span className="font-bold">Deployment</span>, <span className="font-bold">Low Voltage Cabling</span>, <span className="font-bold">Maintenance</span>, and <span className="font-bold">Disposition</span>. 
                      Five service lines that keep POS running, in one area or end-to-end.</p>
                    <p></p>
                  </div>
                </>
              }
              link={{
                href: "/services",
                label: "See How We Support The Lifecycle",
                variant: "dark",
              }}
              reverse
              textColor="text-brand-black"
              bgColor="bg-white"
          />
        </div>
        <div id="servicesParent" className="max-w-7xl w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          <Card
            text={
              <>
                <h3 className="text-lg font-bold text-brand-navy">Procurement</h3>
                <p className="">
                  New and refurbished POS hardware from every major manufacturer, sourced and stocked 
                  in our 240,000 sq ft facility.
                </p>
              </>
            }
            link={{
              href: "/services/procurement",
              label: "See Procurement",
              variant: "dark",
              prefetch: false
            }}
          />
          <Card
            text={
              <>
                <h3 className="text-lg font-bold text-brand-navy">Deployment</h3>
                <p className="">
                  Staging, imaging, kitting, and install for multi-site rollouts. 1,000+ rollouts 
                  delivered in under 8 weeks.
                </p>
              </>
            }
            link={{
              href: "/services/deployment",
              label: "See Deployment",
              variant: "dark",
              prefetch: false
            }}
          />
          <Card
            text={
              <>
                <h3 className="text-lg font-bold text-brand-navy">Low Voltage Cabling</h3>
                <p className="">
                  Structured cabling to OSHA and BICSI standards, labeled, tested, and certified. 
                  5,000,000+ feet installed.
                </p>
              </>
            }
            link={{
              href: "/services/low-voltage",
              label: "See Cabling",
              variant: "dark",
              prefetch: false
            }}
          />
          <Card
            text={
              <>
                <h3 className="text-lg font-bold text-brand-navy">Maintenance</h3>
                <p className="">
                  1,850+ field technicians within 100 miles of 99% of the U.S. 90% of service calls 
                  resolved the same day.
                </p>
              </>
            }
            link={{
              href: "/services/maintenance",
              label: "See Maintenance",
              variant: "dark",
              prefetch: false
            }}
          />
          <Card
            text={
              <>
                <h3 className="text-lg font-bold text-brand-navy">Disposition</h3>
                <p className="">
                  Removal, data destruction, buyback, and certified recycling, under documented chain 
                  of custody.
                </p>
              </>
            }
            link={{
              href: "/services/disposition",
              label: "See Disposition",
              variant: "dark",
              prefetch: false
            }}
          />
        </div>
      </section>

      <section className="w-[80%] my-15 mx-auto">
        <div className="w-full flex flex-col items-center">
          <div className="max-w-381 w-[75%] text-brand-black text-center">
            <h2 className="">
              Built for Enterprise Environments. Proven at Scale.
            </h2>
            <h3 className="">
              Trusted by Operators Across Retail, Grocery, QSR, Hospitality, Convenience, and Distribution.
            </h3>
          </div>
          <div className="max-w-381 w-full lg:w-[80%] my-5 mt-10">
            <LogoSlider logos={customerLogos} speed={75} />
          </div>
        </div>
      </section>

      <section className="relative w-full py-14">
        <div className="absolute inset-0 z-10 opacity-50">
            <img src="/IWT_Logomark_White.png" alt="White IW logo displayed on section background" />
        </div>
        <div className="relative z-20 container mx-auto flex justify-center">
          <div className="w-[90%]">
            <Blurb 
              media={{
                type: "image",
                src: "/iw-technologies-pos-hardware-lifecycle-services.webp",
                alt: "IW Technologies five service lines on a timeline: procurement, deployment, low voltage cabling, maintenance, disposition.",
                title: "The Full POS Hardware Lifecycle at IW Technologies",
                width: 700,
                height: 500,
              }}
              text={
                <>
                  <h3>Someone Has to Own POS. We Do.</h3>
                  <p>POS is critical infrastructure. When it works, operations stay focused and customers keep moving. That reliability depends on clear ownership.</p>
                  <p>From sourcing and deployment to maintenance, refurbishment, and retirement, we take responsibility for POS in the field across its full lifecycle.</p>
                  <p>We believe critical infrastructure calls for long-term thinking, clear accountability, and partners committed to seeing it through.</p>
                </>
              }
              rounded
              textColor="text-brand-black"
            />
          </div>
        </div>
      </section>
      <section className="relative z-20 w-full py-14">
        <div className="container mx-auto flex flex-col items-center">
          <div className="w-[90%]">
            <Blurb 
              media={{
                type: "video",
                youtubeId: "L4O1ejWfDAc",
              }}
              text={
                <>
                  <h3>Long-term Ownership Changes Decisions.</h3>
                  <p>
                    When you’re accountable for the full lifecycle, you plan differently. 
                    You deploy differently. You service differently. 
                    You think beyond the install and optimize for what happens years later.
                  </p>
                  <p className="font-medium">That shows up in how assets are deployed, serviced, and retired.</p>
                  <p>That mindset is why customers bring us in…not just to roll out POS, but to own it.</p>
                </>
              }
              link={{
                href: "/get-in-touch",
                label: "Let's Build Your Next Roll Out",
                variant: "dark",
              }}
              reverse
              textColor="text-brand-black"
            />
          </div>
        </div>
      </section>
      <section
      className="w-full py-14 mb-5 bg-brand-black">
        <div className="container mx-auto flex justify-center">
          <div className="w-[90%]">
              <Blurb 
              media={{
                type: "image",
                src: "/one-partner-full-accountability.webp",
                alt: "Blue tinted image of IW team in meeting",
                width: 512,
                height: 342,
              }}
              text={
                <>
                  <h3>
                    One Partner. Full Accountability. <br/> POS Managed for the Long-term.
                  </h3>
                  <p>
                    With a massive inventory of IT assets and the most skilled and
                    dedicated technicians in the industry, we are here to help you succeed.
                  </p>
                </>
              }
              link={{
                href: "/get-in-touch",
                label: "Let's Work Together",
                variant: "light",
              }}
              rounded
              textColor="text-white"
            />
          </div>
        </div>
      </section>

      <section id="testimonies"
      className="w-full flex flex-col items-center py-10 gap-8">
        <div className="w-[85%] mx-auto mb-5 text-brand-black text-center">
          <h2>
            What our name sounds like when we're not in the room.
          </h2>
          <h3 className="">
              Real notes from the people who run the floor: grocery, retail, hospitality, and restaurants.
            </h3>
        </div>
        <div className="max-w-7xl w-[85%] lg:h-fit xl:h-72 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            text={
              <>
                <div className="flex flex-col gap-2">
                  <h4 className="text-brand-navy">GROCERY</h4>
                  <p className="text-xl font-accent">
                    “They're clutch.<span className="text-brand-gold"> They're on point.</span>”
                  </p>
                </div>
                <div className="flex flex-col text-sm">
                  <p className="font-semibold">IT Vendor Manager</p>
                  <p className="text-xs">Fortune 500 grocery chain</p>
                </div>
              </>
            }
            justify="justify-between"
          />
          <Card
            text={
              <>
                <div className="flex flex-col gap-2">
                  <h4 className="text-brand-navy">RETAIL</h4>
                  <p className="text-xl font-accent">
                    “Cyndi brought Terry in within two minutes.
                    <span className="text-brand-gold"> They need superhero capes to wear.</span>”
                  </p>
                </div>
                <div className="flex flex-col text-sm">
                  <p className="font-semibold">Store Operations Manager</p>
                  <p className="text-xs">National retail group</p>
                </div>
              </>
            }
            justify="justify-between"
          />
          <Card
            text={
              <>
              <div className="flex flex-col gap-2">
                <h4 className="text-brand-navy">HOSPITALITY</h4>
                <p className="text-xl font-accent">
                  “Packaged extremely well and shipped so quickly...
                  <span className="text-brand-gold"> I'll pass your info to other park managers.</span>”
                </p>
              </div>
              <div className="flex flex-col text-sm">
                <p className="font-semibold">IT Manager</p>
                <p className="text-xs">Leading North American theme park</p>
              </div>
              </>
            }
            justify="justify-between"
          />
          <Card
            text={
              <>
                <div className="flex flex-col gap-2">
                  <h4 className="text-brand-navy">RESTAURANTS</h4>
                  <p className="text-xl font-accent">
                    “He was a huge help 
                    <span className="text-brand-gold"> getting everything set up and executed perfectly.</span>”
                  </p>
                </div>
                <div className="flex flex-col text-sm">
                  <p className="font-semibold">Operations Manager</p>
                  <p className="text-xs">Leading national fast-casual restaurant</p>
                </div>
              </>
            }
            justify="justify-between"
          />
        </div>
      </section>

      <section className="w-full my-15 mx-auto">
        <div className="max-w-381 w-[80%] mx-auto flex flex-col items-center">
          <div className="text-brand-black text-center">
            <h2>
              Our Partners
            </h2>
          </div>
          <div className="w-full my-5 mt-10">
            <LogoSlider logos={partnerLogos} speed={20} />
          </div>
        </div>
      </section>
      
    </div>
  );
}