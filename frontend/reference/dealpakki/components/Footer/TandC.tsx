// Purpose. Displays the full terms and conditions content.
// The component arranges the terms into document sections and exposes them to its route.
import React from 'react'
// Import side effects from ./styles.css so this file can reuse that local module.
import './styles.css';

// Define the TandC React component. It returns the interface rendered by its caller.
const TandC = () => {
  // Return the JSX tree that React renders for this component.
  return (
      <div>
         {/* Group the content in a semantic header element. */}
         <header>
          {/* Render the section heading. */}
          <h1>Terms & Conditions</h1>
          </header>
      
         {/* <nav>
          <h1 id="contents">Contents</h1>
      
           <ul>
           <li><a href="#personal-info">Personal info</a>
            <ul><li><a href="#misc_children">Children</a></li></ul>
            </li>
           
           <li><a href="#collection">Collection</a>
            <ul><li><a href="#collection_tracking">Tracking technologies</a></li></ul>
            </li>
            
           <li><a href="#use">Use</a>
            </li>
          
           <li><a href="#disclosure">Disclosure</a>
            <ul>
             <li><a href="#disclosure_partners">Partners</a></li>
             <li><a href="#disclosure_legal">Legal process</a></li>
             </ul></li>
            
           <li><a href="#storage">Storage</a>
            <ul>
             <li><a href="#storage_location">Where your info lives</a></li>
             <li><a href="#storage_duration">How long we keep your info</a></li>
             </ul></li>
            
          <li><a href="#misc">About</a>
           <ul><li><a href="#choice">Your choices</a></li>
            <li><a href="#change">Changes to this policy</a></li>
            <li><a href="#contact">Contact us</a></li>
            </ul></li>
            
           </ul>
          </nav> */}
         
         {/* Group the content in a semantic article element. */}
         <article>
      
          {/* <nav className="to-top"><a href="#contents">back to top</a></nav> */}
      
          <section>
      
           {/* Render the section heading. */}
           <h1 id="personal-info">Terms of Service</h1>
           
           <p>
           Welcome to Deal Pakki!
           <br/>
           <br/>
These terms and conditions outline the rules and regulations for the use of Deal Pakki&apos;s Website, located at dealpakki.online@gmail.com. By accessing this website we assume you accept these terms and conditions. Do not continue to use Deal Pakki if you do not agree to take all of the terms and conditions stated on this page.
<br/>
<br/>
<p>
We employ the use of cookies. By accessing Deal Pakki, you agreed to use cookies in agreement with the Deal Pakki&apos;s Privacy Policy. Most interactive websites use cookies to let us retrieve the user&apos;s details for each visit. Cookies are used by our website to enable the functionality of certain areas to make it easier for people visiting our website. Some of our affiliate/advertising partners may also use cookies.
</p>
<br/>
<br/>
<p>
Deal Pakki and/or its licensors own the intellectual property rights for all material on Deal Pakki. All intellectual property rights are reserved. You may access this from Deal Pakki for your own personal use subject to restrictions set in these terms and conditions.
</p>
<br/>
<br/>
<p>
You must not
<br/>Republish material from Deal Pakki
<br/>Sell, rent or sub-license material from Deal Pakki
<br/>Reproduce, duplicate or copy material from Deal Pakki
<br/>Redistribute content from Deal Pakki
</p>
<br/>
<br/>
<p>
Parts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. Deal Pakki does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of Deal Pakki,its agents and/or affiliates. Comments reflect the views and opinions of the person who post their views and opinions. To the extent permitted by applicable laws, Deal Pakki shall not be liable for the Comments or for any liability, damages or expenses caused and/or suffered as a result of any use of and/or posting of and/or appearance of the Comments on this website.
</p>
<br/>
<br/>
<p>
Deal Pakki reserves the right to monitor all Comments and to remove any Comments which can be considered inappropriate, offensive or cause a breach of these Terms and Conditions.
</p>
<br/>
<br/>
<p>
You are entitled to post the Comments on our website and have all necessary licenses and consents to do so:
<br/>The Comments do not invade any intellectual property right, including without limitation copyright, patent or trademark of any third party.
<br/>	The Comments do not contain any defamatory, libellous, offensive, indecent or otherwise unlawful material which is an invasion of privacy.
<br/>	The Comments will not be used to solicit or promote business or custom or present commercial activities or unlawful activity.
</p>
<br/>
<br/>
<p>
Without prior approval and written permission, you may not create frames around our Webpages that alter in any way the visual presentation or appearance of our Website.  
</p>
<br/>
<br/>
<p>
We reserve the right to request that you remove all links or any particular link to our Website. You approve to immediately remove all links to our Website upon request. We also reserve the right to amen these terms and conditions and it&apos;s linking policy at any time. 
</p>
<br/>
<br/>
<p>
If you find any link on our Website that is offensive for any reason, you are free to contact and inform us any moment. We will consider requests to remove links but we are not obligated to or so or to respond to you directly.
</p>
<br/>
<br/>
<p>
We do not ensure that the information on this website is correct, we do not warrant its completeness or accuracy; nor do we promise to ensure that the website remains available or that the material on the website is kept up to date.  
</p>
<br/>
<br/>
<p>
To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will:
<br/>limit or exclude our or your liability for death or personal injury.
<br/>limit or exclude our or your liability for fraud or fraudulent misrepresentation.
<br/>limit any of our or your liabilities in any way that is not permitted under applicable law; or
<br/>exclude any of our or your liabilities that may not be excluded under applicable law.
<br/>As long as the website and the information and services on the website are provided free of charge, we will not be liable for any loss or damage of any nature.
</p>

          </p>
           </section>
        
      
          </article>
          </div>
  )
}

// Export TandC as the default value of this module.
export default TandC;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - TERMS MAINTENANCE
// ------------------------------------------------------------
// The hardcoded document needs to remain synchronized with the separate Terms
// dialog.
//
// ISSUE 2 - GLOBAL CSS
// ------------------------------------------------------------
// The imported stylesheet has unscoped selectors that can affect other pages.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
