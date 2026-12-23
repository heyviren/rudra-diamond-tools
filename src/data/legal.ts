/**
 * Terms & Conditions and Privacy Policy text.
 * Body lines: "- " starts a bullet, **text** is bold. Update "updated" whenever the wording changes.
 * If analytics, ads or a form backend are ever added, the privacy policy must change too.
 */
export interface LegalDoc {
  title: string;
  path: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

export const terms: LegalDoc = {
  title: "Terms & Conditions",
  path: "/terms-and-conditions/",
  updated: "23 December 2026",
  intro: "These terms apply when you use rudradiamondtools.com, ask us for a quotation, or buy products or services directly from Vishwa Engineering. Please read them before you place an order.",
  sections: [
    {
      heading: "Who we are",
      body: [
        "Rudra Diamond Tools is a brand of Vishwa Engineering, a manufacturer and exporter based in Navsari, Gujarat, India (GSTIN 24ANYPP8689F1ZY, IEC ANYPP8689F, Udyam UDYAM-GJ-16-0043703). In these terms, “we”, “us” and “our” mean Vishwa Engineering. “You” means the person or business using the website or buying from us."
      ]
    },
    {
      heading: "Using this website",
      body: [
        "The website shows our products and services and lets you contact us. You cannot place or pay for an order on the website itself.",
        "You agree not to misuse the website, for example by trying to break its security, disrupt it, or copy its content in bulk."
      ]
    },
    {
      heading: "Product information",
      body: [
        "We try to keep descriptions, sizes and photos accurate. Photos are representative, and colour, finish and engraving can vary between batches. Specifications may change as we improve our products.",
        "Size charts and weight tables, including stones per carat, are approximate and for guidance only. Our tools help with sorting and inspection. They do not replace a laboratory report, certificate or professional valuation."
      ]
    },
    {
      heading: "Quotations and orders",
      body: [
        "A quotation is an invitation to order, not a binding offer. It is valid for 15 days unless it says otherwise.",
        "An order is confirmed only when we accept it in writing (including email or WhatsApp) or issue a proforma invoice that you approve. If the proforma invoice or a signed agreement says something different from these terms, that document applies.",
        "Please check sizes, quantities, artwork and delivery details before you approve. Minimum quantities depend on the product and are confirmed in the quotation."
      ]
    },
    {
      heading: "Prices, taxes and payment",
      body: [
        "Prices, currency and payment terms are stated in your quotation or proforma invoice. Unless stated otherwise, prices do not include GST, freight, insurance, customs duty, import taxes or bank charges.",
        "Work starts after we receive the advance payment stated in the proforma invoice, and goods are dispatched after the balance is paid, unless we agree credit terms in writing.",
        "Before paying, confirm our bank details by calling a phone number shown on this website. Be careful if you receive a message saying our bank details have changed."
      ]
    },
    {
      heading: "Custom, private-label and laser work",
      body: [
        "If you send us a logo, design, text or code to mark or engrave, you confirm that you own it or have permission to use it. You are responsible for any claim that arises because you did not have that permission.",
        "We may refuse work that appears unlawful, counterfeit or misleading, including false hallmarks or certification marks.",
        "Production starts after you approve the artwork or sample. Small differences in position, shade and depth are normal in laser work. For items you supply to us for marking, tell us their value in advance. If we damage an item through our own carelessness, our responsibility is limited to redoing the work or refunding the charge for it, unless we agree otherwise in writing."
      ]
    },
    {
      heading: "Delivery and risk",
      body: [
        "Dispatch and delivery dates are estimates. We will tell you if we expect a significant delay.",
        "For business orders, delivery terms are stated in the quotation or proforma invoice. If none are stated, risk passes to you when we hand the goods to the courier or freight forwarder. For consumer orders within India, risk passes when the goods are delivered to you.",
        "We keep ownership of the goods until we receive full payment."
      ]
    },
    {
      heading: "Exports and customs",
      body: [
        "We provide a commercial invoice and packing list with export shipments, and can arrange other documents on request. The buyer is responsible for import permits, duties, taxes and compliance in the destination country, unless we agree otherwise in writing.",
        "We may refuse or cancel an order if supplying it would break export-control, sanctions or other applicable law."
      ]
    },
    {
      heading: "Cancellation",
      body: [
        "You can cancel a standard order free of charge before it is dispatched. We will refund what you paid, less any bank charges we cannot recover.",
        "Custom, private-label or made-to-order items cannot be cancelled once production has started.",
        "If we cannot supply your order, we will tell you and refund the amount paid for the items not supplied."
      ]
    },
    {
      heading: "Damaged, faulty or wrong items",
      body: [
        "Please check your goods when they arrive. Tell us within 7 days of delivery if anything is damaged, missing, wrong or faulty, with your invoice number and clear photos or a video. Keep the packaging until we have looked into it.",
        "If we confirm the problem, we will repair or replace the item, supply what is missing, or refund its price. We will pay reasonable return shipping in these cases.",
        "We do not accept returns because you changed your mind, unless we agree in writing first. Custom items can be returned only if they are faulty or not as approved.",
        "Refunds are made to the original payment method within 10 working days after we approve them.",
        "We are not responsible for normal wear, misuse, accidental damage, incorrect cleaning, or repairs and changes made by someone else."
      ]
    },
    {
      heading: "Buying on Amazon",
      body: [
        "Some links on this website lead to Amazon. Orders placed there are covered by Amazon’s terms and by the price, delivery, return and refund details shown on the listing, not by the order terms on this page."
      ]
    },
    {
      heading: "Trademarks and content",
      body: [
        "Rudra® and the Rudra logo are trademarks of Vishwa Engineering. The photos, text, charts, brochure and design on this website belong to us or are used with permission.",
        "You may view, print and share our pages and brochure to consider buying from us. You may not use our name, logo, photos or charts to sell other products, or suggest that you are our authorised dealer, without written permission."
      ]
    },
    {
      heading: "Our responsibility to you",
      body: [
        "Nothing in these terms limits rights or responsibilities that the law does not allow us to limit, including consumer rights and liability for fraud.",
        "Otherwise, as far as the law allows, our total liability for an order is limited to the amount you paid for that order, and we are not responsible for indirect losses such as lost profit or lost business.",
        "The website is provided as it is. We do not promise that it will always be available or free of errors, and we are not responsible for other websites we link to."
      ]
    },
    {
      heading: "Events outside our control",
      body: [
        "We are not responsible for delay or failure caused by events we cannot reasonably control, such as natural disasters, strikes, war, government action, customs delays, transport disruption or power failure."
      ]
    },
    {
      heading: "Privacy",
      body: [
        "Our Privacy Policy explains how we use personal information."
      ]
    },
    {
      heading: "Law and disputes",
      body: [
        "Please contact us first so we can try to settle any problem directly. These terms are governed by the laws of India. The courts at Navsari, Gujarat have jurisdiction. If you are a consumer, you can still use any court or consumer commission that the law gives you access to."
      ]
    },
    {
      heading: "Changes to these terms",
      body: [
        "We may update these terms and will show the new date at the end of this page. The terms in place when your order was confirmed apply to that order."
      ]
    }
  ]
};

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  path: "/privacy-policy/",
  updated: "23 December 2026",
  intro: "This policy explains what personal information Vishwa Engineering collects through rudradiamondtools.com and when you contact or buy from us, why we use it, and the choices you have.",
  sections: [
    {
      heading: "In short",
      body: [
        "- We use your details to answer your enquiry and handle your order.",
        "- We do not sell your personal information.",
        "- This website has no advertising or analytics trackers.",
        "- You can ask us to show, correct or delete your information."
      ]
    },
    {
      heading: "Who is responsible",
      body: [
        "Vishwa Engineering, which owns the Rudra Diamond Tools brand, is responsible for your personal information. Our contact details are at the end of this policy."
      ]
    },
    {
      heading: "Information we collect",
      body: [
        "**Enquiries.** Our form asks for your name, phone or WhatsApp number, country or city, and message. Email, company, business type, product interest and quantity are optional. The form does not save these details on our website. It opens WhatsApp or your email app with the message filled in, and we receive it only when you press send.",
        "**Orders.** When you buy from us, we may also need billing and delivery addresses, GST or tax number, payment and transaction references, and shipping details. We do not collect card details on this website.",
        "**Artwork and files.** We receive any logos, designs or samples you send for custom work.",
        "**Technical information.** Our hosting provider may automatically process your IP address, browser type, pages requested and time of visit to deliver the website and keep it secure."
      ]
    },
    {
      heading: "Why we use it",
      body: [
        "- To reply to you and prepare quotations.",
        "- To make, deliver and support your order.",
        "- To issue invoices and meet tax, customs and other legal duties.",
        "- To keep the website secure and prevent fraud.",
        "- To handle complaints and legal claims.",
        "We use your information because you gave it to us for these purposes or agreed to its use, because we need it for your order, because the law requires it, or, where the law allows, for our legitimate business needs. We send marketing messages only if you agree, and you can stop them at any time."
      ]
    },
    {
      heading: "Cookies and browser storage",
      body: [
        "We do not set advertising or analytics cookies. If you use the day/night button, your choice is saved in your own browser so the site remembers it. It does not identify you, and you can remove it by clearing your browser data.",
        "The contact page shows a Google Map. When it loads, Google may receive your IP address and use its own cookies."
      ]
    },
    {
      heading: "Who we share it with",
      body: [
        "We share only what is needed with:",
        "- our website hosting provider (Vercel) and our email provider;",
        "- WhatsApp, if you choose to message us there;",
        "- banks, couriers, freight forwarders and customs agents who handle your order;",
        "- accountants and professional advisers;",
        "- government bodies, courts or police where the law requires it.",
        "WhatsApp, Google, Amazon, Facebook and Instagram handle information under their own privacy policies when you use their services or follow our links to them."
      ]
    },
    {
      heading: "Information sent to other countries",
      body: [
        "We are based in India, and some of our service providers may process information in other countries, including the United States. If you order from outside India, your details are also used in India and in the countries your shipment passes through. We take reasonable steps to protect information when it is transferred."
      ]
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep enquiries that do not become orders for up to 2 years. We keep order, invoice and export records for as long as tax and other laws require, normally up to 8 years. We then delete the information or make it anonymous, unless we need it for a dispute."
      ]
    },
    {
      heading: "How we protect it",
      body: [
        "The website uses an encrypted (HTTPS) connection, and we limit access to people who need the information for their work. No system is completely secure. If a breach affects your information, we will notify you and the authorities as the law requires."
      ]
    },
    {
      heading: "Your rights",
      body: [
        "Depending on the law that applies to you, you can ask us to:",
        "- tell you what information we hold about you and give you a copy;",
        "- correct or update it;",
        "- delete it when we no longer need it;",
        "- stop using it, or withdraw consent you gave earlier.",
        "Under Indian law, you may also be able to name someone to use these rights if you die or cannot act for yourself. Withdrawing consent does not affect what we did before.",
        "Email us to make a request. We may need to check your identity. We aim to reply within 30 days. If you are not satisfied, you can complain to the data protection authority that applies to you."
      ]
    },
    {
      heading: "Children",
      body: [
        "This website is meant for businesses and adults. We do not knowingly collect information from anyone under 18. If you think a child has sent us information, please tell us and we will delete it."
      ]
    },
    {
      heading: "Changes to this policy",
      body: [
        "We may update this policy when our practices or the law change. The date at the end of this page shows the latest version."
      ]
    },
    {
      heading: "Contact and complaints",
      body: [
        "For privacy questions, requests or complaints, contact our Grievance Officer using the details below."
      ]
    }
  ]
};

export const legalDocs = [terms, privacy];
