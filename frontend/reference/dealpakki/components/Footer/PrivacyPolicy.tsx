// Purpose. Displays the privacy policy content.
import React from 'react'
// Import side effects from ./styles.css so this file can reuse that local module.
import './styles.css';


// Define the PrivacyPolicy React component. It returns the interface rendered by its caller.
const PrivacyPolicy = () => {
  // Return the JSX tree that React renders for this component.
  return (
    <div>
       {/* Group the content in a semantic header element. */}
       <header>
        {/* Render the section heading. */}
        <h1>Privacy Policy</h1>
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
    
        {/* 
         */}
    
        {/* Group the content in a semantic section element. */}
        <section>
    
         {/* Render the section heading. */}
         <h1 id="personal-info">Personal info</h1>
         <p>
         One of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that are collected and recorded by Deal Pakki and how we use it.
This Privacy Policy applies only to our online activities and is valid for visitors to our website with regard to the information that they share and/or collect in Deal Pakki. This policy is not applicable to any information collected offline or via channels other than this website.
By using our website, you hereby consent to our Privacy Policy and agree to its terms.

        </p>
    
          {/* Render the section heading. */}
          <h1 id="misc_children">Children</h1>
        <p>
        Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.
        </p>
         </section>
       
        {/* <nav className="to-top"><a href="#contents">back to top</a></nav> */}
       
        <section>
        
         {/* Render the section heading. */}
         <h1 id="collection">Required Info</h1>
          <p>
          The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.
When you register for an Account, we may ask for your contact information, including items such as name, company name, address, email address, and telephone number.
          </p>
          
    
         </section>
    
        {/* <nav className="to-top"><a href="#contents">back to top</a></nav> */}
    
        <section>
    
         {/* Render the section heading. */}
         <h1 id="use">Why do we need your info</h1>
         <p>
         We use the information we collect in various ways, including to
         <br/>
•	Provide, operate, and maintain our website.<br/>
•	Improve, personalize, and expand our website.<br/>
•	Understand and analyze how you use our website.<br/>
•	Develop new products, services, features, and functionality.<br/>
•	Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.<br/>
•	Send you emails.
         </p>
    
         </section>
    
        {/* <nav className="to-top"><a href="#contents">back to top</a></nav> */}
    
        <section>
    
         {/* Render the section heading. */}
         <h1 id="disclosure">User Legal Rights</h1>
          <p>
          We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:
          <br/>
The right to erasure – You have the right to request that we erase your personal data, under certain conditions.
<br/>
The right to restrict processing – You have the right to request that we restrict the processing of your personal data, under certain conditions.
<br/>
The right to object to processing – You have the right to object to our processing of your personal data, under certain conditions.
<br/>
The right to consent withdrawal – If there is no other legal basis on which Deal Pakki Group may process your personal data, you may withdraw any declaration of consent you have given us at any time and stop further processing. 
<br/>
The right to file a complaint –  Alternatively, you may file a complaint about our processing with the data protection authority in the EU Member State where you normally reside or work.
<br/>
The right to data portability – You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.
If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.

          </p>
         </section>
    
        {/* <nav className="to-top"><a href="#contents">back to top</a></nav> */}
    
        <section>
    
         {/* Render the section heading. */}
         <h1 id="storage">Fraud Prevention</h1>
         <p>
         Deal Pakki follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and are a part of hosting services&apos; analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of \clicks. These are not linked to any information that is personally identifiable. The purpose of the information is to analyze trends, administer the site, track users&apos; movement on the website, and gather demographic information.
         </p>
    
         </section>
    
        {/* <nav className="to-top"><a href="#contents">back to top</a></nav> */}
    
        <section>
    
    
          {/* Render the section heading. */}
          <h1 id="misc_changes">Changes</h1>
          <p>
          We may update our Privacy Policy from time to time. Thus, we advise you to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately, after they are posted on this page.
          <br/>
          If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at dealpakki@gmail.com.
          </p>
    
         </section>
    
        </article>
        </div>
  )
}

// The component returns headings and policy paragraphs grouped into readable sections.
export default PrivacyPolicy

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - POLICY MAINTENANCE
// ------------------------------------------------------------
// Policy text is hardcoded in JSX and needs review whenever actual data
// practices change.
//
// ISSUE 2 - GLOBAL CSS
// ------------------------------------------------------------
// The imported stylesheet includes unscoped selectors such as body and header
// that can affect other routes.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
