export type Solution = {
  slug: string;
  group: 'management' | 'marketing';
  title: string;
  short: string;
  eyebrow: string;
  headline: string;
  description: string;
  icon: string;
  outcomes: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export const solutions: Solution[] = [
  {
    slug: 'pos-billing',
    group: 'management',
    title: 'POS & billing',
    short: 'Keep orders, bills and payments together at the counter.',
    eyebrow: 'KEEP THE COUNTER MOVING',
    headline: 'Busy counter. Clear billing.',
    description: 'Give your team one place to take orders, build bills and record payments—without losing sight of the rush.',
    icon: 'ReceiptText',
    outcomes: [
      { title: 'Keep orders organised', body: 'Bring items and order details into a consistent counter workflow.' },
      { title: 'Make billing easy to follow', body: 'Keep the bill connected to the order your team is handling.' },
      { title: 'Record payment clearly', body: 'Make it easier to review how completed orders were paid.' },
    ],
    steps: [
      { title: 'Build the order', body: 'Select the items and check the order details.' },
      { title: 'Send it into service', body: 'Pass the order through the kitchen workflow configured for your outlet.' },
      { title: 'Complete the bill', body: 'Record payment and keep the transaction available for review.' },
    ],
    faqs: [
      { question: 'Can this work for a busy takeaway counter?', answer: 'That is one of the workflows we discuss during setup. The order, kitchen and payment sequence should match how your counter actually operates.' },
      { question: 'Will it work with my existing printer?', answer: 'Share your printer model and current setup. We will check compatibility before recommending a configuration.' },
      { question: 'Can my team get help learning the system?', answer: 'Yes. Setup and team training are part of the support conversation, so the people using it understand the workflow.' },
    ],
    related: ['kitchen-workflow', 'business-insights', 'staff-access'],
  },
  {
    slug: 'qr-ordering',
    group: 'management',
    title: 'QR menu & ordering',
    short: 'Let customers explore the menu and order from their own phones.',
    eyebrow: 'FROM SCAN TO ORDER',
    headline: 'Your menu. In their hands.',
    description: 'Let customers explore your menu and place an order from their own phone, with a digital experience that feels like your restaurant.',
    icon: 'ScanLine',
    outcomes: [
      { title: 'Make the menu easy to explore', body: 'Present food, categories and prices in a clear mobile experience.' },
      { title: 'Keep the choice with the customer', body: 'Let people take their time choosing without needing a paper menu.' },
      { title: 'Connect browsing with ordering', body: 'Give the selected items a clear route into your order workflow.' },
    ],
    steps: [
      { title: 'Scan your QR', body: 'A customer opens the menu on their own phone.' },
      { title: 'Choose what looks good', body: 'They explore the menu and build their order.' },
      { title: 'Move the order forward', body: 'The order enters the service process configured for your outlet.' },
    ],
    faqs: [
      { question: 'Can the menu use my restaurant’s branding?', answer: 'The menu experience is designed around your restaurant, including the content and visual direction agreed during setup.' },
      { question: 'Is this only a digital menu?', answer: 'BiteLogic covers QR menu ordering as well. We will agree how customers place orders and how those orders reach your team.' },
      { question: 'How is this different from QR self-ordering?', answer: 'This focuses on the menu and ordering journey. QR self-ordering focuses on the busy-counter setup, where customers order on their own phones.' },
    ],
    related: ['qr-self-ordering', 'kitchen-workflow', 'restaurant-websites'],
  },
  {
    slug: 'qr-self-ordering',
    group: 'management',
    title: 'QR self-ordering',
    short: 'Self-ordering for busy counters, using the phone in each customer’s hand.',
    eyebrow: 'SELF-ORDERING, ON THEIR PHONE',
    headline: 'A self-ordering kiosk. Without the kiosk.',
    description: 'Put a QR at your counter and let customers order from their own phones. A practical self-ordering approach for fast-moving food businesses.',
    icon: 'QrCode',
    outcomes: [
      { title: 'Their own ordering screen', body: 'Each customer uses the phone already in their hand.' },
      { title: 'Room for simultaneous ordering', body: 'People can build orders independently instead of sharing one physical ordering screen.' },
      { title: 'A kitchen-friendly handoff', body: 'Plan the order journey around the team preparing the food.' },
    ],
    steps: [
      { title: 'Place the QR where people arrive', body: 'Make the entry point clear at your counter or ordering area.' },
      { title: 'Let customers choose', body: 'They open the menu and place an order on their phone.' },
      { title: 'Prepare and hand over', body: 'Your team works through the configured order and kitchen process.' },
    ],
    faqs: [
      { question: 'Do I need a large touchscreen kiosk?', answer: 'This concept uses a QR and the customer’s phone as the ordering screen. Any other equipment depends on your outlet’s requirements.' },
      { question: 'Can more than one person order at once?', answer: 'Customers use their own phones rather than taking turns at one shared screen. We will review your expected order volume when planning the setup.' },
      { question: 'Where does payment happen?', answer: 'We agree the payment sequence for your business during setup, including whether payment happens before the kitchen receives the order.' },
    ],
    related: ['qr-ordering', 'pos-billing', 'kitchen-workflow'],
  },
  {
    slug: 'kitchen-workflow',
    group: 'management',
    title: 'Kitchen workflow',
    short: 'Give the kitchen a clearer way to receive and work through orders.',
    eyebrow: 'MAKE THE HANDOFF CLEAR',
    headline: 'The right order. Ready for the kitchen.',
    description: 'Give kitchen teams a structured way to receive and work through orders, using the ticket or display setup that suits the outlet.',
    icon: 'ChefHat',
    outcomes: [
      { title: 'Clear order details', body: 'Keep items and instructions together at the point of preparation.' },
      { title: 'Less repeated information', body: 'Connect the order-taking process with the kitchen handoff.' },
      { title: 'A workflow that fits', body: 'Plan preparation points and routing around your operation.' },
    ],
    steps: [
      { title: 'An order is placed', body: 'The order begins at the POS or configured customer ordering flow.' },
      { title: 'The kitchen receives the details', body: 'A configured ticket or display workflow carries the information forward.' },
      { title: 'The team prepares the order', body: 'Preparation follows a clear handoff instead of repeated verbal instructions.' },
    ],
    faqs: [
      { question: 'Do I have to use a kitchen display?', answer: 'No single setup suits every kitchen. We will review whether a ticket printer, a display or another supported configuration fits your operation.' },
      { question: 'Can preparation areas receive different items?', answer: 'Routing requirements can be discussed during setup. We will confirm the configuration needed for your categories and preparation areas.' },
      { question: 'Will you help us map the workflow?', answer: 'Yes. Understanding how orders move through your kitchen is part of choosing the right setup.' },
    ],
    related: ['pos-billing', 'qr-self-ordering', 'inventory'],
  },
  {
    slug: 'inventory',
    group: 'management',
    title: 'Inventory tracking',
    short: 'Keep a clearer view of stock, availability and what is running low.',
    eyebrow: 'KNOW WHAT IS RUNNING LOW',
    headline: 'Stock you can keep an eye on.',
    description: 'Bring more visibility to ingredients and stock, so availability decisions start with recorded information rather than a last-minute check.',
    icon: 'PackageSearch',
    outcomes: [
      { title: 'Keep stock information together', body: 'Give the team a clearer place to review tracked items.' },
      { title: 'Watch availability', body: 'Make low or unavailable stock part of the operational conversation.' },
      { title: 'Decide what happens at zero', body: 'Agree how your setup should warn or restrict ordering when stock runs out.' },
    ],
    steps: [
      { title: 'Set up the items you track', body: 'Start with the ingredients or stock records relevant to your operation.' },
      { title: 'Record stock movement', body: 'Keep stock records aligned with your day-to-day process.' },
      { title: 'Review and act', body: 'Check availability and plan your next stock decision.' },
    ],
    faqs: [
      { question: 'Can this track ingredients and finished items?', answer: 'We will review your menu and inventory needs, then confirm the item or ingredient tracking configuration that fits them.' },
      { question: 'What happens when something runs out?', answer: 'The stock policy is agreed during setup. Depending on the configuration, this may involve a warning or restricting an unavailable item.' },
      { question: 'Will the numbers stay accurate without staff input?', answer: 'Reliable stock information depends on the configured workflow and accurate records of stock received, used and adjusted. We help the team understand that process.' },
    ],
    related: ['kitchen-workflow', 'business-insights', 'pos-billing'],
  },
  {
    slug: 'business-insights',
    group: 'management',
    title: 'Business insights',
    short: 'Bring recorded sales and operational information into a clearer view.',
    eyebrow: 'SEE BEYOND A BUSY COUNTER',
    headline: 'Know how the day really went.',
    description: 'Bring recorded sales and operational information into a clearer view, so you can ask better questions about what is working.',
    icon: 'ChartNoAxesCombined',
    outcomes: [
      { title: 'Review recorded sales', body: 'Look at the business through the transactions captured in your setup.' },
      { title: 'Spot useful patterns', body: 'Review available item and order information instead of relying only on memory.' },
      { title: 'Stay closer to operations', body: 'Use a dashboard to follow the information your system records.' },
    ],
    steps: [
      { title: 'Capture the activity', body: 'Orders and transactions create the underlying records.' },
      { title: 'Bring information together', body: 'The configured dashboard presents the available business data.' },
      { title: 'Choose the next action', body: 'Use that view to guide a closer review or an operational decision.' },
    ],
    faqs: [
      { question: 'What will I be able to see?', answer: 'We will confirm the reports and dashboard views available for your setup, based on the workflows and information being recorded.' },
      { question: 'Is sales reporting the same as profit reporting?', answer: 'No. Sales alone do not show profit. Any profitability view needs the relevant cost information and a clearly defined calculation.' },
      { question: 'Can the dashboard focus on what matters to me?', answer: 'Tell us what you need to review. We will discuss the available views and any custom work required.' },
    ],
    related: ['pos-billing', 'inventory', 'loyalty-rewards'],
  },
  {
    slug: 'staff-access',
    group: 'management',
    title: 'Staff access & controls',
    short: 'Plan access around the responsibilities of each role.',
    eyebrow: 'THE RIGHT ACCESS FOR THE ROLE',
    headline: 'Give the team what they need.',
    description: 'Plan access around responsibilities, so everyday tasks and sensitive actions have a clearer place in the workflow.',
    icon: 'UsersRound',
    outcomes: [
      { title: 'Separate responsibilities', body: 'Define which roles need access to which parts of the system.' },
      { title: 'Handle sensitive actions deliberately', body: 'Agree where additional permission or confirmation is appropriate.' },
      { title: 'Make onboarding clearer', body: 'Help each person learn the tasks relevant to their role.' },
    ],
    steps: [
      { title: 'Map the roles', body: 'Identify who works at the counter, in operations and in management.' },
      { title: 'Configure access', body: 'Set up supported permissions for those responsibilities.' },
      { title: 'Introduce the workflow', body: 'Show the team how to use the parts of the system assigned to them.' },
    ],
    faqs: [
      { question: 'Can staff and owners have different access?', answer: 'Role-based access is part of the setup discussion. We will confirm the controls available for the workflows you choose.' },
      { question: 'Can sensitive actions need extra permission?', answer: 'Tell us which actions need tighter control. We will review the supported permissions and confirmation steps.' },
      { question: 'Can access change as the team changes?', answer: 'Access should be reviewed when responsibilities change. Support can help you work through the appropriate updates.' },
    ],
    related: ['pos-billing', 'kitchen-workflow', 'business-insights'],
  },
  {
    slug: 'restaurant-websites',
    group: 'marketing',
    title: 'Restaurant websites',
    short: 'A branded digital front door, built around the next customer action.',
    eyebrow: 'YOUR OWN DIGITAL FRONT DOOR',
    headline: 'A good first impression. Before the first visit.',
    description: 'Give people a clear, branded place to discover your restaurant, explore the menu and take the next step.',
    icon: 'Globe',
    outcomes: [
      { title: 'Tell your story properly', body: 'Bring food, atmosphere and business information into one considered experience.' },
      { title: 'Make the next step obvious', body: 'Guide visitors towards an enquiry, a visit or your ordering journey.' },
      { title: 'Build around your brand', body: 'Create a mobile-friendly presence that belongs to your business.' },
    ],
    steps: [
      { title: 'Choose the goal', body: 'Decide whether the priority is discovery, enquiries or direct ordering.' },
      { title: 'Build the experience', body: 'Organise content, menu and calls to action around that goal.' },
      { title: 'Connect the next step', body: 'Link visitors to the contact or ordering flow agreed for your website.' },
    ],
    faqs: [
      { question: 'Can the website connect to my menu?', answer: 'Yes, the menu journey is part of planning the site. We will agree whether visitors browse a menu, enter an ordering flow or contact your team.' },
      { question: 'Will it work well on phones?', answer: 'The website is designed with mobile visitors in mind, including readable content and clear actions.' },
      { question: 'Can you use our branding and domain?', answer: 'Share the brand assets and domain details you already have. We will review what is needed to use them in the project.' },
    ],
    related: ['qr-ordering', 'whatsapp-marketing', 'branded-apps'],
  },
  {
    slug: 'loyalty-rewards',
    group: 'marketing',
    title: 'Loyalty & rewards',
    short: 'Give regular customers a clear reason to return.',
    eyebrow: 'GIVE THE NEXT VISIT A REASON',
    headline: 'Turn a good visit into “I’m coming back.”',
    description: 'Create a loyalty experience around the customers you want to retain and the rewards your business can comfortably offer.',
    icon: 'Gift',
    outcomes: [
      { title: 'Make the reward easy to understand', body: 'Give customers a clear reason to join and return.' },
      { title: 'Keep the rules practical', body: 'Define how people earn and redeem rewards in your business.' },
      { title: 'Help staff explain it', body: 'Build a programme your counter team can describe without a long pitch.' },
    ],
    steps: [
      { title: 'Define the behaviour', body: 'Decide which repeat-customer action the programme should encourage.' },
      { title: 'Choose the reward', body: 'Agree an offer and redemption rules that suit the business.' },
      { title: 'Introduce the experience', body: 'Set up the customer and team workflow for the agreed programme.' },
    ],
    faqs: [
      { question: 'Do we have to use points?', answer: 'The programme should fit the business. We will discuss the reward structure and confirm what is included in the proposed setup.' },
      { question: 'Can it use our restaurant’s branding?', answer: 'The customer experience should feel connected to your business. Branding is considered when the programme is designed.' },
      { question: 'How do we choose a useful reward?', answer: 'Start with what customers value and what the business can sustain. We will help turn that into clear earning and redemption rules.' },
    ],
    related: ['whatsapp-marketing', 'restaurant-websites', 'branded-apps'],
  },
  {
    slug: 'whatsapp-marketing',
    group: 'marketing',
    title: 'WhatsApp marketing',
    short: 'Plan useful customer communication and the API setup behind it.',
    eyebrow: 'STAY IN THE CONVERSATION',
    headline: 'Give customers a reason to hear from you.',
    description: 'Plan WhatsApp communication around useful offers, updates and repeat visits, with API requirements and customer permission considered from the start.',
    icon: 'MessageCircle',
    outcomes: [
      { title: 'Keep the message relevant', body: 'Give every campaign a clear reason to reach the customer.' },
      { title: 'Connect the next action', body: 'Guide people towards the menu, an enquiry or the offer you are sharing.' },
      { title: 'Plan the setup properly', body: 'Review account, messaging and integration requirements for the intended workflow.' },
    ],
    steps: [
      { title: 'Define the audience and purpose', body: 'Start with customers who want to hear from your business.' },
      { title: 'Prepare the communication', body: 'Agree the message, offer and destination.' },
      { title: 'Configure the required setup', body: 'Review the API and account requirements before putting the workflow in place.' },
    ],
    faqs: [
      { question: 'Is this just a WhatsApp button on my website?', answer: 'A contact button and a WhatsApp marketing setup serve different purposes. Tell us what communication you need so we can scope the right approach.' },
      { question: 'Will it use my business’s WhatsApp account?', answer: 'We will review your existing account and the requirements of the proposed setup before confirming the connection.' },
      { question: 'Are messaging costs included?', answer: 'Any platform costs and setup charges should be identified in the proposal. We will make the scope clear before work begins.' },
    ],
    related: ['loyalty-rewards', 'restaurant-websites', 'branded-apps'],
  },
  {
    slug: 'branded-apps',
    group: 'marketing',
    title: 'Branded apps & experiences',
    short: 'A custom digital experience shaped around your customer journey.',
    eyebrow: 'BUILT AROUND YOUR CUSTOMER JOURNEY',
    headline: 'A digital experience that feels like your business.',
    description: 'Have a customer journey that needs more than a standard website? Plan a branded application around the way people discover, order from or return to your business.',
    icon: 'Smartphone',
    outcomes: [
      { title: 'Start with the customer’s task', body: 'Focus the product on what someone needs to accomplish.' },
      { title: 'Keep the experience consistent', body: 'Bring the brand and the journey together across the agreed screens.' },
      { title: 'Build to a clear scope', body: 'Confirm features, connections and support before development.' },
    ],
    steps: [
      { title: 'Map the journey', body: 'Identify the customer problem and the steps needed to solve it.' },
      { title: 'Agree the product', body: 'Define the screens, features and platform that fit the project.' },
      { title: 'Build and introduce', body: 'Develop the agreed experience and help prepare it for use.' },
    ],
    faqs: [
      { question: 'Does this mean a native mobile app?', answer: 'The right format depends on the use case. We will discuss whether a web application or another approach fits the customer journey.' },
      { question: 'Can it connect to the rest of our setup?', answer: 'Share the systems and connections you need. We will assess them and identify what can be included in the project.' },
      { question: 'Can we start with a smaller version?', answer: 'We can discuss a focused first scope around the most useful customer task, with later additions considered separately.' },
    ],
    related: ['restaurant-websites', 'loyalty-rewards', 'whatsapp-marketing'],
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((solution) => solution.slug === slug);
}
