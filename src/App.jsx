import LenisScroll from "./components/lenis-scroll";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

// Sections
import HeroSection from "./sections/hero-section";
import FaqSection from "./sections/faq-section";
import TrustedCompanies from "./sections/trusted-companies";
import Features from "./sections/features";
import WorkflowSteps from "./sections/workflow-steps";
import Testimonials from "./sections/testimonials";
import PricingPlans from "./sections/pricing-plans";
import CallToAction from "./sections/call-to-action";

export default function App() {
    return (
        <>
            <LenisScroll />
            <Navbar />
            
            {/* Background Effects */}
            <div className="fixed inset-0 overflow-hidden -z-20 pointer-events-none">
                <div className="absolute rounded-full top-80 left-2/5 -translate-x-1/2 size-130 bg-[#D10A8A] blur-[100px]" />
                <div className="absolute rounded-full top-80 right-0 -translate-x-1/2 size-130 bg-[#2E08CF] blur-[100px]" />
                <div className="absolute rounded-full top-0 left-1/2 -translate-x-1/2 size-130 bg-[#F26A06] blur-[100px]" />
            </div>

            <main className='px-4'>
                {/* Home */}
                <section id='home'>
                    <HeroSection />
                </section>

                {/* About (Mapped to Features/Workflow) */}
                <section id='about'>
                    <Features />
                
                </section>

                <section id='gallery'>
        <WorkflowSteps />  {/* This is actually your Gallery component */}
    </section>

                {/* Collections */}
                <section id='collections'>
                    <TrustedCompanies />
                    <Testimonials />
                </section>

                <section id='contact'>
                    
                    <Testimonials />
                </section>
                

                {/* Custom Curtains (Mapped to Pricing Plans) */}
                <section id='custom'>
                    <PricingPlans />
                </section>

                {/* Trade Program (Mapped to CTA) */}
                <section id='trade'>
                    <CallToAction />
                </section>

                {/* FAQ */}
                <section id='faq'>
                    <FaqSection />
                </section>

                
            </main>

            <Footer />
        </>
    );
}