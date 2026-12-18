import type { Metadata } from "next";
import { BASE_URL } from "@/sanity/lib/constants";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import LinkButton from "@/components/LinkButton";

export const metadata: Metadata = {
  title: "POS Hardware Buyback & Trade-In | IW Technologies",
  description: "Sell used POS hardware to IW Technologies. Take a buyback payment, or apply the value as credit toward new or refurbished equipment with 10% added.",
  openGraph: {
        type: "website",
        siteName: "IW Technologies",
        title: "POS Hardware Buyback & Trade-In | IW Technologies",
        description: "Sell used POS hardware to IW Technologies. Take a buyback payment, or apply the value as credit toward new or refurbished equipment with 10% added.",
        url: `${BASE_URL}/products/buy-back`,
        images: [
            {
                url: `${BASE_URL}/iw-logo-simple.png`,
                alt: 'Hardware Buyback & Trade-In with IW Technologies',
            }
        ],
    },
};

export default function DeploymentPage() {
    return (
        <div>
            <section className="h-96 text-white">
                <Hero 
                    imageSrc="/serviceImages/DeploymentHero.webp"
                    imageAlt="IW Deployment page hero image"
                    imageWidth={1900}
                    imageHeight={400}
                    text={
                    <>
                        
                    </>
                    }
                />
            </section>

            <section className="w-full flex justify-center bg-brand-black text-brand-black">
                <div className="w-full py-14 mt-4 bg-background rounded-t-2xl">
                    <div className="max-w-381 w-[80%] mx-auto flex flex-col gap-10">
                        <div className="w-full flex flex-col gap-2">
                            <h1 className="w-fit border-b-4 border-brand-aqua px-2 pl-0">POS Hardware Buyback & Trade-In</h1>
                            <p className="">
                                IW Technologies buys used POS hardware from retail, grocery, QSR, hospitality, and convenience chains: 
                                full fleets from refreshes, remodels, and store closures. Send us the list of what's coming out and 
                                we'll make a buyback offer. Take it as payment, or apply it as credit toward new or refurbished hardware 
                                and get 10% more value.
                            </p>
                        </div>

                        <div className="w-full flex flex-col items-center mx-auto my-5">
                            <LinkButton href="/get-in-touch" label="Send your hardware list." target="_blank" variant="dark" />
                        </div>

                        <div className="w-full flex flex-col gap-2">
                            <p className="">
                                IW Technologies is one of the largest buyers and resellers of used retail technology in the world. We've been 
                                refurbishing and reselling retail hardware since the late 1970s.
                            </p>
                            <p className="font-bold">
                                Buyback is asset recovery, not a scrap pickup
                            </p>
                            <div className="w-full flex flex-col py-5 gap-2">
                                <p className="font-bold">
                                    What we buy back
                                </p>
                                <p className="">
                                    We buy POS terminals and all-in-ones, receipt and kitchen printers, barcode scanners, cash drawers, 
                                    payment peripherals, and handhelds and mobile computers. Mixed-brand fleets are fine. We refurbish 
                                    and resell across NCR, Toshiba, HP, Lenovo, Oracle Micros, Epson, Zebra, and more, so we buy across all of them.
                                </p>
                            </div>
                        </div>

                        <div className="w-full flex flex-col p-5 my-5 rounded-3xl bg-brand-black text-white gap-5">
                            <h3>Connected Platforms for Full Lifecycle Control</h3>
                            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-3 rounded-3xl  gap-5">
                                <div data-aos="fade-up-left" className="w-full flex flex-col rounded-2xl">
                                    <h3 
                                        className="
                                        relative w-fit p-4 rounded-t-full bg-brand-navy
                                        before:content-[''] before:absolute before:bottom-0 before:-right-4 
                                        before:h-4 before:w-4 before:pointer-events-none
                                        before:bg-[radial-gradient(circle_at_100%_0,transparent_16px,var(--color-brand-navy)_16.5px)]
                                        ">
                                        1.
                                    </h3>
                                    <p className="p-4 bg-brand-navy rounded-tr-2xl">Send your list</p>
                                    <p className="grow p-4 bg-brand-navy rounded-b-2xl">
                                        Make, model, and quantity is plenty to start. Part numbers and configurations sharpen the offer.
                                    </p>
                                </div>
                                <div data-aos="fade-up-left" data-aos-delay="300" className="w-full flex flex-col rounded-2xl">
                                    <h3 
                                        className="
                                        relative w-fit p-4 rounded-t-full bg-brand-navy
                                        before:content-[''] before:absolute before:bottom-0 before:-right-4 
                                        before:h-4 before:w-4 before:pointer-events-none
                                        before:bg-[radial-gradient(circle_at_100%_0,transparent_16px,var(--color-brand-navy)_16.5px)]
                                        ">
                                        2.
                                    </h3>
                                    <p className="p-4 bg-brand-navy rounded-tr-2xl">We price the project</p>
                                    <p className="grow p-4 bg-brand-navy rounded-b-2xl">
                                        The offer reflects how many sites are involved and where they are, your timeline, whether equipment 
                                        comes back on consolidated pallets or site by site, who covers shipping, whether cables and power 
                                        supplies are included, and how it's packed.
                                    </p>
                                </div>
                                <div data-aos="fade-up-left" data-aos-delay="600" className="w-full flex flex-col rounded-2xl">
                                    <h3 
                                        className="
                                        relative w-fit p-4 rounded-t-full bg-brand-navy
                                        before:content-[''] before:absolute before:bottom-0 before:-right-4 
                                        before:h-4 before:w-4 before:pointer-events-none
                                        before:bg-[radial-gradient(circle_at_100%_0,transparent_16px,var(--color-brand-navy)_16.5px)]
                                        ">
                                        3.
                                    </h3>
                                    <p className="p-4 bg-brand-navy rounded-tr-2xl">We pull it, or you ship it</p>
                                    <p className="grow p-4 bg-brand-navy rounded-b-2xl">
                                        Our field technicians can deinstall on-site under documented chain of custody, 
                                        or your team can ship consolidated pallets to our facility in Elgin, IL.
                                    </p>
                                </div>
                                <div data-aos="fade-up-left" data-aos-delay="900" className="w-full flex flex-col rounded-2xl">
                                    <h3 
                                        className="
                                        relative w-fit p-4 rounded-t-full bg-brand-navy
                                        before:content-[''] before:absolute before:bottom-0 before:-right-4 
                                        before:h-4 before:w-4 before:pointer-events-none
                                        before:bg-[radial-gradient(circle_at_100%_0,transparent_16px,var(--color-brand-navy)_16.5px)]
                                        ">
                                        4.
                                    </h3>
                                    <p className="p-4 bg-brand-navy rounded-tr-2xl">You choose payment or credit</p>
                                    <p className="grow p-4 bg-brand-navy rounded-b-2xl">
                                        When the project is complete, we pay the agreed value. 
                                        Or apply it as credit toward new or refurbished hardware or on-site services, with 10% added.
                                    </p>
                                </div>
                            </div> {/* end of list */}
                        </div>

    

                        {/* Questions */}
                        <div className="w-full flex flex-col gap-4">
                            <h3 className="w-fit border-b-4 border-brand-aqua px-2 pl-0 my-2.5 font-semibold">Before You Sell</h3>

                            <div className="w-full flex flex-col p-4 gap-1 rounded-3xl bg-white overflow-hidden shadow-md">
                                <h4 className="font-semibold">What do we need to send to get a POS hardware buyback offer?</h4>
                                <p>
                                    Send IW Technologies a list of the hardware you're retiring. Make, model, and quantity is plenty to start, and full part numbers 
                                    and configurations sharpen the offer if you have them. That list is the only real prerequisite. IW prices the project from there, 
                                    factoring in how many sites are involved, your timeline, and how the equipment gets back to us.
                                </p>
                            </div>

                            <div className="w-full flex flex-col p-4 gap-1 rounded-3xl bg-white overflow-hidden shadow-md">
                                <h4 className="font-semibold">Do we have to buy new hardware from IW to sell our used POS equipment?</h4>
                                <p>
                                    No. IW Technologies buys used POS hardware with no purchase obligation, and you can take the buyback as a straight payment. 
                                    Applying the value as credit toward new or refurbished hardware or on-site services is an option, not a condition, and it adds 10% to the value if you choose it. 
                                </p>
                            </div>

                            <div className="w-full flex flex-col p-4 gap-1 rounded-3xl bg-white overflow-hidden shadow-md">
                                <h4 className="font-semibold">Who handles removal and shipping for a POS hardware buyback?</h4>
                                <p>
                                    Either IW or you, depending on what fits the project. IW Technologies' own field technicians can deinstall the hardware on-site 
                                    and move it under documented chain of custody, which is the usual route for a refresh, remodel, or store closure. Or your team 
                                    can ship equipment back on consolidated pallets. Who handles removal and shipping is one of the factors that sets the final offer.
                                </p>
                            </div>

                            <div className="w-full flex flex-col p-4 gap-1 rounded-3xl bg-white overflow-hidden shadow-md">
                                <h4 className="font-semibold">Can buyback run as a standing program across every refresh, remodel, and store closure?</h4>
                                <p>
                                    Yes. Hardware comes out of stores every time a chain refreshes, remodels, or closes a location, so IW Technologies can set buyback 
                                    up as a standing program instead of a one-off sale. Reclamation becomes standard on every hardware upgrade IW runs for you, and 
                                    each cycle's value can roll straight into credit toward the next order.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}