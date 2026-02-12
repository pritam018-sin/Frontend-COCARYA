
import FrameScrollHero from './FrameScrollHero';
import ProductIntro from './ProductIntro';
import OurStory from './OurStory';
import Ingredients from './Ingredients';
import ProcessTimeline from './ProcessTimeline';
import FlavorScroll from './FlavorScroll';
import VideoBreak from './VideoBreak';
import Stats from './Stats';
import CTA from './CTA';

export default function Home() {
    return (
        <>
            <FrameScrollHero />
            <section id="intro">
                <ProductIntro />
            </section>
            <OurStory />
            <section id="ingredients">
                <Ingredients />
            </section>
            <section id="process">
                <ProcessTimeline />
            </section>
            <section id="flavors">
                <FlavorScroll />
            </section>
            <VideoBreak />
            <Stats />
            <CTA />
        </>
    );
}
