

export interface Service {
  id: number;
  title: string;
  description: string;
  content: string[];
  image?: string;
}

export const services: Service[] = [
  // {
  //   id: 1,
  //   title: "Mailroom Management",
  //   description: "Streamline your business mailroom with reliable, efficient, and hassle-free mailroom management services.",
  //   content: [
  //     "We manage the collection, sorting, processing, and distribution of business mail and documents, ensuring smooth and reliable operations.",
  //     "Our mailroom management solutions help businesses organize their correspondence, maintain accuracy, and ensure prompt delivery. From handling incoming and outgoing mail to managing document flow, we focus on providing a seamless and well-organized process that saves valuable time, reduces manual effort, and improves overall productivity"
  //   ]
  // },
  // {
  //   id: 2,
  //   title: "B/W prints for Residential",
  //   image: "./assets/Service 2_B&W.jpg",
  //   description: "Black and white printing services.",
  //   content: [
  //     "We provide professional black-and-white printing solutions for businesses, corporate companies, and walk-ins. From everyday office documents to large-volume printing requirements, we ensure clear print quality, accuracy, and consistent results.",
  //     "Our services are designed to handle bulk orders efficiently while maintaining affordable pricing and timely delivery. We focus on providing reliable printing support that meets business needs and improves overall workflow."
  //   ]
  // },
  // {
  //   id: 3,
  //   title: "Document Scanning and Digitisation",
  //   image: "./assets/Service 3_Document scanning and digitisationService.jpg",
  //   description: "Document scanning and digitisation services.",
  //   content: [
  //     "We provide reliable document scanning and digitisation services to convert physical documents into digital formats. From office records and business files to large volumes of paperwork, we ensure clear scanning, accurate conversion, and easy access to digital documents.",
  //     "Our services help businesses reduce physical storage needs, improve document management, and enhance accessibility. We focus on providing efficient scanning solutions that save time, reduce clutter, and support digital transformation initiatives."
  //   ]
  // },
  // {
  //   id: 4,
  //   title: "Document shredding",
  //   image: "./assets/Service 4_Document Shredding.jpg",
  //   description: "Secure document shredding services.",
  //   content: [
  //     "We provide secure document shredding services to help businesses protect sensitive information. Our shredding solutions ensure that confidential documents are destroyed beyond recovery, safeguarding your data and ensuring compliance with privacy regulations.",
  //     "Our services are designed to handle both one-time and recurring shredding needs, offering flexible options that fit your business requirements. We focus on providing reliable and efficient shredding solutions that give you peace of mind."
  //   ]
  // },
  // {
  //   id: 5,
  //   title: "Subscription Based Printing",
  //   image: "./assets/Service 5_Subscription-based printing.jpg",
  //   description: "Subscription-based printing solutions.",
  //   content: [
  //     "We offer flexible printing plans designed to meet the regular printing needs of walk-ins, businesses, offices, and institutions. Customers can choose suitable plans based on their printing volume and requirements, ensuring convenient access to reliable black-and-white printing services.",
  //     "Our subscription solutions help businesses manage printing expenses, simplify order processes, and maintain a consistent supply of printed documents. We focus on affordability, convenience, and timely service to support ongoing business operations."
  //   ]
  // },
  // {
  //   id: 6,
  //   title: "Scanning and OCR conversion",
  //   image: "./assets/6_Scanning and OCR conversion.jpg",
  //   description: "Scanning and OCR conversion services.",
  //   content: [
  //     "We provide comprehensive scanning and OCR (Optical Character Recognition) conversion services to help businesses digitize their documents and improve accessibility. Our solutions ensure accurate text recognition and seamless integration with existing digital workflows.",
  //     "We help individuals and businesses reduce paperwork, organize digital records, and save time through convenient and efficient document solutions."

  //   ]
  // },
  // {
  //   id: 7,
  //   title: "Stickers and labels",
  //   description: "Custom stickers and label printing.",
  //   content: [
  //     "We provide customized sticker and label printing solutions for businesses, offices, and individual customers. From product labels to identification stickers, we ensure clear printing and quality finishes.",
  //     "Our services offer flexible options to meet different requirements, with a focus on accuracy, durability, and timely delivery."
  //   ]
  // },
  {
    id: 8,
    title: "Photocopy",
    image: "./assets/Service 8_Photocopy.jpg",
    description: "Reliable photocopy services.",
    content: [
      "We provide high-quality photocopying services for individuals, businesses, and institutions. From single-page copies to bulk document duplication, we ensure clear, accurate, and consistent results.",
      "Our services offer convenient and affordable copying solutions with quick turnaround times to meet everyday document needs."
    ]
  },
  // {
  //   id: 9,
  //   title: "Finishing work (folding and stapling)",
  //   description: "Professional document finishing services.",
  //   content: [
  //     "We provide professional document finishing services, including folding and stapling, to give printed materials a neat and organized appearance. Our services are ideal for reports, booklets, brochures, and business documents.",
  //     "With careful finishing and attention to detail, we save customers valuable time and effort while delivering ready-to-use documents that look professional and are easy to handle, share, and distribute."
  //   ]
  // },
  {
    id: 10,
    title: "App based printing services",
    image: "./assets/Service 10_App based printing.jpg",
    description: "Convenient app-based printing solutions.",
    content: [
      "We offer convenient app-based printing solutions that allow users to easily submit print jobs from their mobile devices or computers. Our app streamlines the printing process, making it simple to upload documents, select print options, and manage orders on the go.",
      "With easy ordering, flexible options, and doorstep delivery, we help customers save time and effort while enjoying a smooth and hassle-free printing experience."
    ]
  },

  {
    id: 11,
    title: "Why Choose Us",
    description: "Reasons to choose our services.",
    content: [
      "We are committed to providing reliable, affordable, and high-quality printing and document management solutions tailored to your needs. Whether it's a single print, bulk order, or business requirement, we focus on delivering convenience, accuracy, and timely service.",
      "With 24/7 availability, quick turnaround times, and customer-focused solutions, we ensure support whenever you need us. Your time, convenience, and satisfaction are our priority. We go the extra mile to make every order easier, faster, and more reliable, giving you a service you can count on whenever you need it."
    ]
  },

   {
    id: 12,
    title: "Terms & Conditions",
    description:
      "By accessing and using sprinted website and services, you agree to the following terms and conditions.",
    content: [
      "1. Business Policy",
      "   . Sprinted provides printing, photocopying, scanning, document management, and related services.",
      "   . All orders are subject to service availability and confirmation. Pricing depends on order quantity, specifications, and service requirements.",
      "   . Customers must provide accurate information and clear documents.",

      "2. Service Terms",
      "   . Orders are processed according to the confirmed requirements.",
      "   . Any changes after order confirmation may affect pricing and delivery timelines.",
      "   . Delivery timelines depend on order size, location, and availability.",
      "   . Customers are responsible for ensuring submitted documents comply with applicable laws and copyright regulations.",
      "   . sprinted reserves the right to decline unlawful or inappropriate requests.",

      "3. Payment & Cancellation",
      "   . Payments must be completed according to the agreed terms.",
      "   . Advance payment may be required for bulk orders.",
      "   . Cancellations and modifications are subject to the order's processing stage.",
      "   . Refund requests will be reviewed based on the service provided and applicable refund policy.",

      "4. Privacy & Confidentiality",
      "   . Customer information is collected for order processing, communication, and service delivery.",
      "   . Documents and personal details are handled with appropriate care and confidentiality.",
      "   . Customer information will not be shared with unauthorized third parties.",

    ],
  },



  {
    id: 13,
    title: "Industries",
    description:
      "Explore the various industries we serve with our printing solutions.",
    content: [
      "   . Healthcare & Hospitals",
      "   . Educational Institutions",
      "   . Corporate Offices",
      "   . Banking & Financial Institutions",
      "   . Government & Public Sector",
      "   . Retail & E-commerce",
      "   . Manufacturing Industries",
      "   . IT & Technology Companies",
      "   . Legal & Professional Services",
      "   . Real Estate & Construction",
      "   . Logistics & Transportation",
      "   . Small & Medium Businesses"
    ]
  },



];
