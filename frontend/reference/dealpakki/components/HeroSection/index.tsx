// Purpose. Composes the two home page hero panels.
import Hero1 from "./hero1";
// Import Hero2 from ./hero2 so this file can reuse that local module.
import Hero2 from "./hero2";

// Define the Hero React component. It returns the interface rendered by its caller.
const Hero = () => {    
    // Hero supplies the copy and media to Hero1 and Hero2 and controls their placement.
    return (
    <div className="hero">
        <div className="hero__spacing"></div>
        {/* Render the reusable Hero1 component with hero1Headline, hero1Title, hero1Content, hero1Image props. */}
        <Hero1
            hero1Headline="new arrivals"
            hero1Title="new collection"
            hero1Content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam at ipsum eu nunc commodo posuere et sit amet ligula."
            hero1Image={"image1.png"}
        />
        {/* Render the reusable Hero2 component with hero2Title, hero2Content, hero2Image props. */}
        <Hero2
            hero2Title="new collection"
            hero2Content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam at ipsum eu nunc commodo posuere et sit amet ligula."
            hero2Image={"image2.png"}
            />
    </div>
    );
}

// Export Hero as the default value of this module.
export default Hero;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - HARDCODED PROMOTIONS
// ------------------------------------------------------------
// Both hero panels receive fixed copy and artwork. Changes require source
// updates and should reflect available offers.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
