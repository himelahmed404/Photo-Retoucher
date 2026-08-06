"use client";

import { motion } from "framer-motion";

const introParagraphs = [
  'Effective as of August 22, 2021. Thank you for choosing Outsource Experts Ltd (“Path”, “we”, “us”, “our”). By signing up or otherwise visiting, using, or engaging with our website and services (together, the “Path’s Website” or “Site”), this Privacy Policy explains how we use any personal information we collect about you when you use this Site. Please note that we may update this policy from time to time.',
  "By visiting this website, you consent to the collection and use of your Personal Data as described herein. If you do not agree with the terms set out herein, please do not visit this website. If required by applicable law, we will seek your explicit consent to process Personal Data collected on this website or volunteered by you. Kindly note that any consent will be entirely voluntary. However, if you do not grant the requested consent to the processing of your Personal Data, the use of this website may not be possible.",
];

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    paragraphs: ["The Privacy Policy is here to do two things:"],
    list: [
      "Explain the way we use information that you share with us;",
      "Ensure that you understand what information we collect with your permission, and what we do and do not do with it.",
    ],
  },
  {
    id: "scope",
    title: "2. Scope of this Policy",
    paragraphs: [
      "This Privacy Policy applies only to the actions of Outsource Experts Ltd. and users with respect to this website. It does not extend to any websites that can be accessed from this website including, but not limited to, any links we may provide to social media websites.",
    ],
  },
  {
    id: "data-collected",
    title: "3. Data Collected",
    paragraphs: [
      "We may collect the following data, which includes personal data, from you:",
    ],
    list: [
      "Name;",
      "Job title;",
      "Profession;",
      "Company name;",
      "Contact information such as email addresses, mailing addresses, billing information, and telephone numbers;",
      "Vat registered number;",
      "Company website;",
      "Images for our services;",
      "Demographic information such as postcode, preferences and interests;",
      "Financial information such as credit and/or debit card numbers;",
      "IP address (automatically collected);",
      "Web browser type and version (automatically collected);",
      "Operating system (automatically collected); and",
      "Where our site does require an account, we will collect user names and passwords.",
    ],
  },
  {
    id: "how-we-use",
    title: "4. How we use the data collected",
    paragraphs: [
      "Consistent with the permissions you give us to collect the information, we may use the information we collect, including your personal information:",
    ],
    list: [
      "to provide, personalize, and improve your experience with the Services and products, and advertising (including for third-party products and services) made available on or outside the Site;",
      "internal record keeping;",
      "to meet contractual obligations;",
      "to ensure technical functionality of the Site, develop new services, and analyze your use of the Service, including your interaction with the Site;",
      "to communicate with you for Site-related or research purposes including via emails, telephone, fax or mail, which you agree to receive. At any time you may opt out by emailing us;",
      "to communicate with you, either directly or through one of our partners, for marketing and promotional purposes via emails, notifications, or other messages, consistent with any permissions you may have communicated to us. You may opt out by emailing us;",
      "to process your payment or prevent or detect fraud;",
      "to enforce this Privacy Policy, the Terms and Conditions, and any other terms that you have agreed to, including to protect the rights, property, or safety of Path, its users, or any other person, or the copyright-protected content of the site;",
      "If you choose to join our mailing list, your email address will be stored in MailChimp. MailChimp are third-party data processors. At any time, you can unsubscribe from our newsletters, either from within the newsletter or by emailing us.",
    ],
    afterList: [
      "Our Site uses Google Analytics. Google Analytics collects information in an anonymous form, including the number of visitors to the site, where visitors have come to the site from and the pages they visited. We use this information to better understand how visitors find Path and how they interact with our Site. We can use this to make adjustments to our website, to deliver a better user experience. This data is retained for 26 months.",
    ],
  },
];

function SectionBody({ paragraphs, list, afterList }) {
  return (
    <div className="mt-4 flex flex-col gap-4 sm:mt-6">
      {paragraphs?.map((paragraph) => (
        <p
          key={paragraph.slice(0, 48)}
          className="text-lg leading-8 text-[#4c515b] sm:text-xl sm:leading-10"
        >
          {paragraph}
        </p>
      ))}

      {list ? (
        <ul className="list-disc space-y-2 pl-6 text-lg leading-8 text-[#4c515b] sm:text-xl sm:leading-10">
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      {afterList?.map((paragraph) => (
        <p
          key={paragraph.slice(0, 48)}
          className="text-lg leading-8 text-[#4c515b] sm:text-xl sm:leading-10"
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export default function PolicyContent() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20 xl:px-[159px]">
        <article className="mx-auto flex w-full max-w-[1122px] flex-col gap-12 font-roboto lg:gap-14">
          <div className="flex flex-col gap-4">
            {introParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-lg leading-8 text-[#4c515b] sm:text-xl sm:leading-10"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {sections.map((section) => (
            <div key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="text-2xl leading-[1.25] font-semibold text-[#1b263b] sm:text-[28px] lg:text-[32px]">
                {section.title}
              </h2>
              <SectionBody
                paragraphs={section.paragraphs}
                list={section.list}
                afterList={section.afterList}
              />
            </div>
          ))}
        </article>
      </div>
    </motion.section>
  );
}
