// MADE AUTOMATICALLY by "Website only/build-legal-pages.py" from the documents in legal-review/source files/.
// Do not edit: change the original document and run the script again.

export type Span = { t: string; b?: boolean };
export type Block =
  | { k: "h"; level: number; text: string }
  | { k: "p"; s: Span[] }
  | { k: "lines"; lines: Span[][] }
  | { k: "ul"; items: Span[][] };
export type LegalDoc = { title: string; updated: string; blocks: Block[] };

/** True while any document still has a [blank] to fill in. The site must not be published until this is false. */
export const HAS_BLANKS = false;

export const LEGAL: Record<"terms" | "privacy" | "health", LegalDoc> = {
 "terms": {
  "title": "Terms of Service",
  "updated": "December 18, 2026",
  "blocks": [
   {
    "k": "p",
    "s": [
     {
      "t": "Effective:",
      "b": true
     },
     {
      "t": " December 18, 2026."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "These Terms are an agreement between you and Directive LLC, a Kentucky limited liability company (\"Directive\", \"we\", \"us\"). They cover the Directive mobile app (the \"App\") and the website at directivefitness.com (the \"Website\"). Together we call them the \"Service\"."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App is available for iPhone and for Android phones."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You agree to these Terms and to our Privacy Policy when you tick the box in the App that says you agree, when you join the beta test, or when you submit an application or a message on the Website. If you do not agree, do not use the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "1. Who can use Directive"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is for adults. You must be at least 18 years old to use the Service. Before you can use the App you are asked to consent to it handling your health information on your device; without that consent the App cannot be used, and you can withdraw it at any time in the App's Settings. The App requests an age-range signal from your device's operating system or app store, asks for your date of birth as a second measure, and will not continue for anyone under 18."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can create an account with Apple, with Google on Android, or with your email address. An account is optional: you need one only for features that use it, such as sharing recipes, meals and foods, and Flight Crew."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App is offered in the United States and Canada. If you use it elsewhere, you are responsible for following your local law."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "2. Health and safety: please read this"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is an informational tool designed to assist with personal fitness, nutrition planning, and macro-tracking. It does not provide medical advice, diagnosis, or treatment. Always consult a qualified physician or healthcare professional before beginning any new diet, caloric deficit program, or exercise regimen, particularly if you are managing a medical condition, taking prescription medications such as GLP-1 agonists, or experiencing rapid weight changes.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The Service's calculations are based on general nutritional formulas. They have not been clinically validated, including for people with medical conditions or people using medications that affect appetite, weight or metabolism."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "California notice (Business and Professions Code section 2068): NOTICE: State law allows any person to provide nutritional advice or give advice concerning proper nutrition—which is the giving of advice as to the role of food and food ingredients, including dietary supplements. This state law does NOT confer authority to practice medicine or to undertake the diagnosis, prevention, treatment, or cure of any disease, pain, deformity, injury, or physical or mental condition and specifically does not authorize any person other than one who is a licensed health practitioner to state that any product might cure any disease, disorder, or condition."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is not a medical device. It is not intended to diagnose, treat, cure or prevent any disease or condition."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What the App gives you are estimates. Your calorie and macronutrient targets, your weight trend, your body-fat estimate, your projected dates and every recommendation are calculated from the figures you enter or import and from general formulas. They can be wrong for you. The App does not know your medical history."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Some foods in the App are shown as a generic food of similar build to a restaurant menu item. These are estimates from public USDA data, not the restaurant's own nutrition information."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App advises; you decide. It includes settings that produce a large calorie deficit, including a short-term mode called Afterburner. Afterburner lasts at most 14 days and can set a daily target below the App's usual minimum of 1,200 calories (women) or 1,500 calories (men), down to 950 or 1,250 calories. Before Afterburner starts at such a target, the App asks you to confirm that you have talked with your doctor; do not start it otherwise. The App may warn you about such a setting, but it will not stop you from choosing it. A recommendation in the App is never an instruction, and nothing changes in your plan unless you choose it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Do not use Directive to restrict your eating, to lose weight, or to increase your training without first getting the approval of a qualified healthcare professional if any of these apply to you:",
      "b": true
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "you are pregnant, trying to become pregnant, or breastfeeding;"
      }
     ],
     [
      {
       "t": "you have, or have had, an eating disorder or disordered eating;"
      }
     ],
     [
      {
       "t": "you have diabetes, heart, kidney or liver disease, or any other condition affected by diet or exercise;"
      }
     ],
     [
      {
       "t": "you take prescription medication, including GLP-1 or other appetite-modulating medication;"
      }
     ],
     [
      {
       "t": "you are underweight, or you have been told by a healthcare professional not to lose weight."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Stop and seek medical help if you feel faint, dizzy or unwell, or if you have chest pain or trouble breathing during exercise. In an emergency, call 911."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A report created by the App, including one labeled for a doctor, trainer or nutritionist, is a summary of the figures you entered. It is not a medical record and it is not a diagnosis."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "YOU USE THE SERVICE AT YOUR OWN RISK. YOU ARE RESPONSIBLE FOR YOUR OWN DECISIONS ABOUT DIET, EXERCISE, MEDICATION AND HEALTH. YOU UNDERSTAND THAT CHANGING YOUR DIET, LOSING OR GAINING WEIGHT, AND EXERCISING CARRY INHERENT RISKS, INCLUDING THE RISK OF INJURY AND ILLNESS, AND YOU VOLUNTARILY ASSUME THOSE RISKS. TO THE FULLEST EXTENT ALLOWED BY LAW, YOU RELEASE US FROM ALL CLAIMS FOR PERSONAL INJURY, ILLNESS OR ANY OTHER HEALTH OUTCOME ARISING FROM YOUR USE OF THE SERVICE, INCLUDING CLAIMS ARISING FROM OUR OWN NEGLIGENCE. THIS RELEASE DOES NOT APPLY TO OUR GROSS NEGLIGENCE, RECKLESSNESS OR INTENTIONAL MISCONDUCT, OR TO ANY LIABILITY THAT CANNOT BE RELEASED BY LAW.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is software. We do not verify, credential, license, employ, supervise or recommend any physical therapist, trainer, coach, doctor or other professional. If you share information from the App with a professional, or follow a program or advice from one, that relationship is between you and that professional, and we are not responsible for it."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "3. Your data stays on your device"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you create an account, it holds who you are, not your health information, so that your subscription and the features you share follow you. Everything you enter is stored on your own device. We do not hold a copy, and the App does not send it to us, except a research summary or a beta copy of your data that you choose to share, as described below."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Information leaves your device only in the ways our Privacy Policy describes: a file you choose to create and share; your device's own backup, if you have it turned on; the subscription record kept by the app store and by our subscription provider once paid plans are available, which contains no health information; the barcode number of a packaged food, or the words of a food search, sent to the Open Food Facts and USDA FoodData Central food databases when you choose to scan or search; the request for a video briefing, sent to our video host when you choose to play one; a monthly research summary, if you choose to share one; a copy of your recent data, if you are a beta tester who agrees to send one; and what your app store's beta testing service collects during the beta."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "That means:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "If you delete the App, use \"Delete all my data\" in its Settings, or lose, reset or replace your device, your data is gone unless you kept a backup.",
       "b": true
      },
      {
       "t": " We cannot recover it for you."
      }
     ],
     [
      {
       "t": "The App lets you save a backup file and restore from it. The file is encrypted with a password you choose. "
      },
      {
       "t": "We do not keep that password and cannot recover it: if you lose it, the backup cannot be opened.",
       "b": true
      },
      {
       "t": " Keeping the file and its password safe is your responsibility."
      }
     ],
     [
      {
       "t": "Other files the App can create for you (a report, a spreadsheet, a calendar file) are not encrypted. Anyone who can open one can read it."
      }
     ],
     [
      {
       "t": "You are responsible for the accuracy of what you enter, and for keeping your own device secure."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Our Privacy Policy explains this in full."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "4. Your license to use the App"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We give you a personal, non-exclusive, non-transferable, revocable license to install and use the App on devices that you own or control (Apple-branded devices, if you got the App from Apple's App Store), for your own personal, non-commercial use, as allowed by the rules of the app store you got it from, including Apple's Usage Rules in the Apple Media Services Terms and Conditions. The App is licensed to you, not sold. A subscription gives you access to paid features for as long as the subscription is active; it does not give you ownership of the App or of any part of it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You may not:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "copy, modify, or create derivative works from the App;"
      }
     ],
     [
      {
       "t": "reverse engineer or decompile the App, except where the law does not allow this restriction;"
      }
     ],
     [
      {
       "t": "sell, rent, lease, sublicense or redistribute the App;"
      }
     ],
     [
      {
       "t": "remove any proprietary notice;"
      }
     ],
     [
      {
       "t": "use the App or the Website in a way that breaks the law or harms us or anyone else;"
      }
     ],
     [
      {
       "t": "attempt to get around the App's subscription or feature limits."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5. Ownership"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The Service, including its software, design, text, graphics, calculations and the Directive name and logo, belongs to us or our licensors and is protected by law. These Terms do not give you any right in it other than the license in section 4."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The information you enter is yours."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose to share monthly research summaries, you allow us to use them, in de-identified and group form, to improve the App. If you send us a beta copy of your data, you allow us to use it only to check and improve the App until it is deleted."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you send us feedback, ideas or suggestions, you allow us to use them freely, without payment or obligation to you."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Content you add or share.",
      "b": true
     },
     {
      "t": " Import only cookbooks and photos you have the right to use. They stay on your device for your own use. If you share a recipe, meal or food, share only content and photos you have the right to share. By sharing, you let us store them and show them to anyone with the link or code. Figures in an item someone else shared are theirs; check them before you rely on them."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Flight Crew.",
      "b": true
     },
     {
      "t": " Do not use Flight Crew check-ins to harass anyone. We may remove a link or limit Flight Crew for anyone who does."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "6. The beta test"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Before public release, the App is offered as a free beta test through your app store's beta testing service (Apple's TestFlight on iPhone). If you take part:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "The beta is provided for testing. It may contain errors, lose data, change without notice, or stop working. Keep a backup file if your data matters to you."
      }
     ],
     [
      {
       "t": "Purchases made in the beta are store test purchases, and you are not charged for them. Some features require a subscription, as described in section 7. Taking part in the beta does not give you a right to keep any feature free afterwards."
      }
     ],
     [
      {
       "t": "We may end the beta, or your access to it, at any time."
      }
     ],
     [
      {
       "t": "The beta testing service's own terms also apply to your use of the beta."
      }
     ],
     [
      {
       "t": "If you agree to it in the App's Settings, we may ask you to send us a copy of your recent data to help us check the App's calculations. Our Privacy Policy, section 5D, explains what is sent and how soon it is deleted."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "7. Plans, the free trial and subscriptions"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Plans.",
      "b": true
     },
     {
      "t": " The App has a free plan, called Directive Free, and two paid plans, called Directive Cruise and Directive Pro. The features in each plan, and the price, are shown in the App before you subscribe. At the time of writing the prices in the United States are $2.99 a month for Directive Cruise and, for Directive Pro, $7.99 a month or $49.99 a year. Directive Cruise is paid by the month only. Directive Pro can be paid by the month or by the year: you choose in the App before you subscribe. We may change prices for new subscribers. We will not raise the price of a subscription you already have without clear notice between 7 and 30 days before the new price applies. The notice states the new price and how to cancel, and it is given by the app store and in the App. If you do not want to pay the new price, cancel before it applies and you will not be charged it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Free introductory period.",
      "b": true
     },
     {
      "t": " Directive Pro may come with a free introductory period offered by the app store, whose length the store shows before you subscribe. Unless you cancel before it ends, your subscription starts and you are charged at the end of the free period. Subscriptions renew automatically at the then current price until you cancel in your app store account settings; cancelling stops the next renewal, and you keep your plan until the end of the period you paid for. Prices are shown in the App before you buy and may differ by country. If the App is allowed to send notifications, it reminds you about two days before a free period ends. You do not have to start a free period: you can use Directive Free for as long as you like."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Subscriptions renew automatically.",
      "b": true
     },
     {
      "t": " A paid plan is a subscription taken out through your app store account (your Apple Account or your Google account) using the app store's in-app purchase. "
     },
     {
      "t": "Payment is charged to your app store account when you confirm the purchase. The subscription renews automatically every month, or every year on the yearly plan, at the price then in effect, until you cancel. To avoid being charged for the next period, cancel at least 24 hours before the end of the current period. Your app store account is charged for the renewal within 24 hours before the end of the current period.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Reminder before a yearly plan renews.",
      "b": true
     },
     {
      "t": " If you are on the yearly plan, the App reminds you 30 days before it renews. It shows a notice in the App and, if you allow notifications, sends one to your phone. The reminder states the plan, the renewal date, the price and how to cancel. The notice in the App has a \"Manage or cancel\" button that opens the app store's own page for your subscription, where you can cancel; tapping the notification on your phone opens the same page."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Right to cancel within 3 business days.",
      "b": true
     },
     {
      "t": " This right applies to every paid plan and to every user, wherever you live. The notice below is also shown in full in the App, on the screen where you subscribe."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You, the buyer, may cancel this agreement, without any penalty or obligation, at any time prior to midnight of the original contract seller's third business day following the date of this contract, excluding Sundays and holidays. To cancel this agreement, mail or deliver a signed and dated notice, or send a telegram which states that you, the buyer, are canceling this agreement, or words of similar effect. This notice shall be sent to: Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The date of this contract is the day you confirm a subscription, or a free trial, with your app store. You may also send the notice by email to support@directivefitness.com; any words that show you do not want to continue are enough. If you cancel in this way, you are refunded everything you paid for that subscription. Ask the app store for the refund first, because it took the payment (the links are under \"Refunds\" below). If the app store declines, email support@directivefitness.com and we will refund you directly, within 10 days of receiving your notice. Please also cancel the subscription in your device's subscription settings, so that the app store does not renew it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "How to cancel.",
      "b": true
     },
     {
      "t": " You can cancel at any time in your device's subscription settings. On an iPhone: open Settings, tap your name, then Subscriptions, then Directive, then Cancel Subscription. On Android: open the Google Play app, tap your profile picture, then Payments and subscriptions, then Subscriptions, then Directive, then Cancel subscription. Deleting the App does not cancel a subscription. When you cancel, you keep the paid features until the end of the period you have paid for."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Refunds.",
      "b": true
     },
     {
      "t": " Payments are processed by the app store you subscribed through (Apple's App Store or Google Play), and refund requests are handled under that app store's policies. Apart from the right to cancel within 3 business days described above, and a refund we owe you under section 11, we do not issue refunds ourselves. To ask for a refund of an App Store subscription, use Apple's refund page at reportaproblem.apple.com. To ask for a refund of a Google Play subscription, use Google Play's refund help page at support.google.com/googleplay/answer/2479637. You can cancel at any time in your device's subscription settings; canceling stops the next renewal. Except where the law requires it, payments are not refundable and we do not give refunds or credits for part of a subscription period. If the law where you live gives you a right to cancel and receive a refund, nothing in these Terms limits that right."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When a paid plan or the trial ends.",
      "b": true
     },
     {
      "t": " The features of that plan stop, and the App moves to Directive Free. If a Directive Pro program (a Targeted Refeed or Afterburner) is running at that moment, it ends, and the App goes back to calculating your ordinary daily targets. Your recorded data stays on your device; ending a plan deletes nothing."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Changing plans.",
      "b": true
     },
     {
      "t": " You can change between Directive Cruise and Directive Pro in your app store's subscription settings. The app store decides when the change takes effect and how any difference is charged."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "8. Charter applications on the Website"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The Website lets you apply for Charter Access by giving your email address and answering some questions. Charter Access is offered in limited groups. Applying records your place and your priority for the current intake; it does not guarantee access, a place in the beta, or any price or benefit. We may change the number of places or the timing at our discretion. You can withdraw your application at any time by emailing privacy@directivefitness.com."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "9. Changes to the Service"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We may add, change or remove features, and we may stop offering the App or the Website. If we remove a paid feature for which you have a current subscription, your remedy is to cancel the subscription, and you may ask the app store for a refund."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "10. Third-party services"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App can read information from your device's health service (Apple Health on iPhone, Health Connect on Android) if you allow it, and it uses the app store's in-app purchase and a subscription service called RevenueCat. If you choose to scan the barcode on a packaged food, or to search for a food by name, the App looks it up in Open Food Facts, a free database written by volunteers, and in USDA FoodData Central, the U.S. Department of Agriculture's public food database. The App also includes food lists built from these two databases. Their entries, and those of the built-in lists, can be incomplete or wrong, so the App shows you the numbers before you log a food, and you can correct them. We are not responsible for the accuracy of those databases or lists. If you choose to play a video briefing, the App streams it from our video host, Bunny (BunnyWay d.o.o.). The briefings are general information, not advice for you personally, and section 2 applies to them. Other products you may use with it, such as a smart scale, a watch or a fitness tracker, are provided by other companies. We are not responsible for those products or for the accuracy of the data they produce."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "11. Ending these Terms"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can stop using the Service at any time by deleting the App. To end a subscription you must also cancel it as described in section 7."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We may suspend or end your access to the Service for a serious breach of these Terms. If we do, we refund any paid time that is left on your subscription. The refund is worked out by the day: the price you paid, multiplied by the days left in the billing period, divided by the days in that billing period. Sections 2, 5, 12 to 16 and 18 continue to apply after these Terms end."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "12. Disclaimer of warranties"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "THE SERVICE IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND IS NOT MEDICAL ADVICE. THE SERVICE IS PROVIDED \"AS IS\" AND \"AS AVAILABLE\". TO THE FULLEST EXTENT ALLOWED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE ACCURATE, UNINTERRUPTED OR ERROR-FREE, THAT YOUR DATA WILL NOT BE LOST, OR THAT USING THE SERVICE WILL PRODUCE ANY PARTICULAR RESULT, INCLUDING ANY WEIGHT, BODY-COMPOSITION, FITNESS OR HEALTH RESULT.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Some states do not allow certain warranties to be excluded, so some of the above may not apply to you."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "13. Limitation of liability"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "TO THE FULLEST EXTENT ALLOWED BY LAW, WE WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF DATA, ARISING FROM OR RELATED TO THE SERVICE OR THESE TERMS, EVEN IF WE HAVE BEEN TOLD THAT SUCH DAMAGES ARE POSSIBLE. THIS LIMITATION DOES NOT APPLY TO LIABILITY ARISING FROM OUR GROSS NEGLIGENCE, RECKLESSNESS OR INTENTIONAL MISCONDUCT, OR TO ANY LIABILITY THAT CANNOT BE LIMITED BY LAW, INCLUDING LIABILITY FOR PERSONAL INJURY WHERE THE LAW DOES NOT ALLOW IT TO BE LIMITED.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "OUR TOTAL LIABILITY FOR ALL CLAIMS RELATED TO THE SERVICE OR THESE TERMS WILL NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID FOR THE APP IN THE 12 MONTHS BEFORE THE CLAIM AROSE, OR (B) US $100. THIS CAP DOES NOT APPLY TO LIABILITY ARISING FROM OUR GROSS NEGLIGENCE, RECKLESSNESS OR INTENTIONAL MISCONDUCT, OR TO ANY LIABILITY THAT CANNOT BE LIMITED BY LAW.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Some states do not allow certain limitations of liability, so some of the above may not apply to you. Nothing in these Terms limits liability that cannot be limited by law."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "14. Your responsibility to us"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "To the extent the law allows, you agree to cover our reasonable losses and costs, including legal fees, arising from a claim by someone else that results from your breach of these Terms or your misuse of the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "15. Governing law and disputes"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "These Terms are governed by the laws of the Commonwealth of Kentucky, without regard to its conflict-of-law rules."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you have a dispute with us, please contact us first at legal@directivefitness.com. We will try to resolve it informally within 60 days. If we cannot, any claim must be brought exclusively in the state or federal courts located in Fayette County, Kentucky, and you and we agree to the exclusive jurisdiction of those courts. Either of us may instead bring an individual claim in small claims court where you live, if it qualifies. Nothing in this section takes away any right the law of the place where you live gives you to bring a claim there."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "16. Terms required by Apple"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This section applies if you got the App from Apple's App Store."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "These Terms are between you and us, not Apple. Apple is not responsible for the App or its content."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Support.",
       "b": true
      },
      {
       "t": " We are solely responsible for support and maintenance of the App. Apple has no obligation to provide any."
      }
     ],
     [
      {
       "t": "Warranty.",
       "b": true
      },
      {
       "t": " If the App fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price, if any. To the fullest extent allowed by law, Apple has no other warranty obligation for the App."
      }
     ],
     [
      {
       "t": "Claims.",
       "b": true
      },
      {
       "t": " We, not Apple, are responsible for addressing any claims relating to the App, including product liability claims, claims that the App fails to conform to a legal requirement, and consumer protection or privacy claims."
      }
     ],
     [
      {
       "t": "Intellectual property.",
       "b": true
      },
      {
       "t": " If someone claims that the App infringes their intellectual property rights, we, not Apple, are responsible for dealing with that claim."
      }
     ],
     [
      {
       "t": "Legal compliance.",
       "b": true
      },
      {
       "t": " You confirm that you are not located in a country subject to a US Government embargo or designated as a \"terrorist supporting\" country, and that you are not on any US Government list of prohibited or restricted parties."
      }
     ],
     [
      {
       "t": "Third-party beneficiary.",
       "b": true
      },
      {
       "t": " Apple and its subsidiaries are third-party beneficiaries of these Terms. Once you accept these Terms, Apple has the right to enforce them against you as a third-party beneficiary."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "17. Changes to these Terms"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We may update these Terms. When we do, we will change the date at the top. If a change is material, we will give you notice before it takes effect, through a prominent notice in the App and on the Website, at least 30 days in advance unless the law requires the change sooner. When a material change takes effect, the App asks you to agree to the updated Terms before you continue using it. A change does not apply to a dispute that arose before it took effect. If you keep using the Service after a change takes effect, you accept the updated Terms. If you do not agree, stop using the Service and cancel any subscription."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "18. General"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If a court finds part of these Terms unenforceable, the rest remains in effect. If we do not enforce a term, that is not a waiver of it. You may not transfer your rights under these Terms; we may transfer ours as part of a sale or reorganization of the business. These Terms and the Privacy Policy are the entire agreement between you and us about the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "19. Contact"
   },
   {
    "k": "lines",
    "lines": [
     [
      {
       "t": "Directive LLC"
      }
     ],
     [
      {
       "t": "952 Winchester Rd, Unit #308, Lexington, KY 40505"
      }
     ],
     [
      {
       "t": "Legal questions: legal@directivefitness.com"
      }
     ],
     [
      {
       "t": "Support: support@directivefitness.com, or the support form at directivefitness.com/support"
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "California residents. Under California Civil Code section 1789.3, California users are entitled to the following consumer rights notice. The Service is provided by Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505, telephone 859-414-6943. The Website is free to use. The App's plans and prices are described in section 7. If you have a complaint about the Service, or want more information about using it, contact us at legal@directivefitness.com. You may also contact the Complaint Assistance Unit of the Division of Consumer Services of the California Department of Consumer Affairs in writing at 1625 North Market Blvd., Suite N 112, Sacramento, California 95834, or by telephone at (800) 952-5210."
     }
    ]
   }
  ]
 },
 "privacy": {
  "title": "Privacy Policy",
  "updated": "December 18, 2026",
  "blocks": [
   {
    "k": "p",
    "s": [
     {
      "t": "Effective:",
      "b": true
     },
     {
      "t": " December 18, 2026."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This policy explains what information Directive handles and what happens to it. It covers the Directive mobile app (the \"App\") and the website at directivefitness.com (the \"Website\"). Directive is published by Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505 (\"Directive\", \"we\", \"us\")."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "In this policy, \"personal information\" means information that identifies you, relates to you, or could reasonably be linked to you. It includes the health and fitness information described in sections 1 and 2. It does not include information that has been de-identified or combined so that it can no longer reasonably be linked to you."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App is available for iPhone and for Android phones."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "The short version"
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Everything you enter into the App, and everything it reads from your device's health service (Apple Health on iPhone, Health Connect on Android), is collected and stored only on your own device. The App does not transmit it to us, and we have no access to it. Your health information stays on your phone, except for things that happen only when you choose them: a barcode lookup or a food search (section 5A); a video stream, when you play a video briefing (section 5B); a monthly research summary, only if you opt in (section 5C); and, for beta testers who agree to it, a copy of their recent data each time they tap Send now (section 5D). Your device's own backup may include your information, as explained in section 6. Please review our separate Consumer Health Data Privacy Policy for the categories of health data we process, our specific purposes for collecting it, and your rights to access or delete your information. It applies to every user, and it gives residents of Washington, Nevada, Connecticut and other states with specific health privacy protections the disclosures those laws require. We do not collect or process your consumer health data without your explicit, separate opt-in consent."
      }
     ],
     [
      {
       "t": "Signing in with an account is optional; you need one only for features such as sharing and Flight Crew. An account holds who you are, not your health information: your food log, weigh-ins and other health records stay on your phone, and our server receives App data only when you choose a feature that sends it (sections 5C and 5D, sharing a recipe, Flight Crew, and feedback)."
      }
     ],
     [
      {
       "t": "The App contains no advertising and no analytics or tracking software. It makes no internet connection of its own except for these: signing in, purchases, a check for notices on our website, barcode lookups and food searches that you start, video briefings that you choose to play, monthly research summaries if you opt in (section 5C), and beta copies that a tester chooses to send (section 5D). We use RevenueCat to manage subscriptions and process purchase-related data, as described in section 4 below. RevenueCat never receives your health information, and it is not started until you have given your consent."
      }
     ],
     [
      {
       "t": "We never sell your information. Health information is never used for advertising or marketing and is never given to data brokers."
      }
     ],
     [
      {
       "t": "If you buy a subscription, the app store you bought it from (Apple's App Store or Google Play) and our subscription provider, RevenueCat, process the purchase. They do not receive your health information."
      }
     ],
     [
      {
       "t": "The Website collects only what you type into its application form or support form."
      }
     ],
     [
      {
       "t": "Directive is for adults aged 18 and over."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Your account"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can sign in with Apple, with Google (on Android), or with a one-time code we email to you. Signing in is optional: you need an account only for features that use it, such as sharing recipes, meals and foods, and Flight Crew. Our server keeps your account: a random account ID, your email address (Apple may give us a private relay address instead), how you signed in, and when. It does not hold your health information, foods, weights or logs, which stay on your phone. If you choose Apple or Google, that company confirms who you are under its own privacy policy and shares your email address with us. The same login can be used for our other apps, and each app's information is kept separate. Signing out leaves your information on your phone. Deleting your account in the App's Settings deletes your account and what our server holds for Directive. If you signed in with Apple, deleting your account also tells Apple to end Directive's access to your Apple ID. You can also ask for deletion without the App at https://directivefitness.com/delete-account."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "1. The App: information you enter"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "To work, the App asks for or lets you record:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Profile:",
       "b": true
      },
      {
       "t": " sex, height and date of birth."
      }
     ],
     [
      {
       "t": "Body data:",
       "b": true
      },
      {
       "t": " weight, target weight, and waist, neck and hip measurements, from which the App estimates your body fat."
      }
     ],
     [
      {
       "t": "Nutrition:",
       "b": true
      },
      {
       "t": " the food and drink you log, as calories, protein, carbohydrate, fat, alcohol and fluids."
      }
     ],
     [
      {
       "t": "Saved foods:",
       "b": true
      },
      {
       "t": " the foods you save, including any you added by scanning a barcode (the product's name, its barcode number and its calories, protein, carbohydrate and fat)."
      }
     ],
     [
      {
       "t": "Activity and recovery:",
       "b": true
      },
      {
       "t": " steps, workouts, resting heart rate and sleep."
      }
     ],
     [
      {
       "t": "Optional health details:",
       "b": true
      },
      {
       "t": " your menstrual cycle start dates, cycle length and period length; your menopause status; and whether you use a GLP-1 or other appetite-modulating medication."
      }
     ],
     [
      {
       "t": "Preferences and plans:",
       "b": true
      },
      {
       "t": " your goal, pace, dietary style, training schedule and planned events."
      }
     ],
     [
      {
       "t": "A profile photo",
       "b": true
      },
      {
       "t": ", if you choose one."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App uses this information for one purpose: to calculate and show your own figures, such as your weight trend, your calorie and macronutrient targets, and your weekly review. If you opt in, it also uses it to make the summaries and copies described in sections 5C and 5D."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App collects and stores this information only on your own device, in the App's own storage. The App does not transmit it to us, and we have no access to it. Nothing you enter is sent to us or anyone else, except the barcode number or the food name you choose to look up (section 5A) and, only if you choose to share them, the summaries and copies described in sections 5C and 5D.",
      "b": true
     },
     {
      "t": " Your device's own backup may include it, as explained in section 6."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Your consent comes first.",
      "b": true
     },
     {
      "t": " Before you can enter any of this, the App shows a separate screen that lists the health information it collects and what it is used for, and asks for your consent. Nothing is entered, imported or started until you tap \"I CONSENT\". The App records the date of your consent and the version of the Consumer Health Data Privacy Policy you were shown. If that policy changes in a material way, the App asks for your consent again. If you do not consent, the App cannot be used."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The optional health details are optional. You can use the App without entering them, and you can switch cycle tracking off at any time in the App."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "2. The App: your device's health service"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose to connect your device's health service (Apple Health on iPhone, Health Connect on Android), the App asks your permission to "
     },
     {
      "t": "read",
      "b": true
     },
     {
      "t": " these, and only these:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "body weight,"
      }
     ],
     [
      {
       "t": "step count,"
      }
     ],
     [
      {
       "t": "sleep,"
      }
     ],
     [
      {
       "t": "resting heart rate,"
      }
     ],
     [
      {
       "t": "workouts,"
      }
     ],
     [
      {
       "t": "calories eaten, as recorded by other apps (used only on a day with no food logged in Directive, as one entry; a day with food logged in Directive is never changed)."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App uses them to fill in your daily log so that you do not have to type the figures. They are stored on your device with the rest of your data."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What the App does not do:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "It does not read body fat, lean body mass, body mass index or any other body-composition figure, even if your scale records one."
      }
     ],
     [
      {
       "t": "It does not write anything to your device's health service."
      }
     ],
     [
      {
       "t": "It does not send information from the health service to us or to any third party."
      }
     ],
     [
      {
       "t": "It does not use information from the health service for advertising, marketing or data mining, and it does not sell it."
      }
     ],
     [
      {
       "t": "The App does not use iCloud or any other cloud service to sync or store your data across devices. Your data, including anything read from your device's health service, is included in your device's own backup (for example, iCloud Backup on an iPhone) if you have that feature turned on. Section 6 explains this and how to turn it off."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A figure you type yourself is never replaced by an imported one."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You choose which of the six types the App may read, on your device's own permission screen. You can change or withdraw that permission at any time in your device's settings for the health service."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you use a fitness tracker, a smart scale or another product, you may be able to have that product share its data with your device's health service. Directive then receives the data through the health service, under the rules above. That sharing is controlled by you and by those companies, not by us."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "3. The App: photos, the camera and the microphone"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose a profile photo, or a photo of a recipe or a nutrition label for the App to read, the App asks permission to open your photo library. The picture you choose stays on your device. The App does not read your other photos."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose to scan a barcode, or to photograph a nutrition label, a restaurant menu or a recipe, the App asks permission to use the camera. It uses the camera only to read barcodes, nutrition labels, menus and recipes you photograph. The text in a photo is read on your phone, by your phone's own text recognition, to fill in the food or the recipe. The photo is not kept and is not sent to us or anyone else."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can also keep a photo of a recipe, or a PDF cookbook you import, with your recipes. These stay on your phone, unless you choose to share a recipe or meal, when its photos are sent with it as described in section 5E. Deleting your data in the App removes them."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you tap the microphone, the App uses your phone's microphone and its speech recognition, on your phone, to turn what you say into a food search or a workout entry. The App does not record or keep the audio, and does not send it anywhere."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "4. The App: purchases and RevenueCat"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Paid plans are sold through your app store's in-app purchase (Apple's App Store or Google Play). We use a service called RevenueCat to check whether a subscription is active. When you buy or restore a subscription:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "The app store",
       "b": true
      },
      {
       "t": " processes the payment. We never receive your payment card details."
      }
     ],
     [
      {
       "t": "RevenueCat is not started until you have given the consent described in section 1."
      }
     ],
     [
      {
       "t": "RevenueCat",
       "b": true
      },
      {
       "t": " receives a random identifier created for your installation of the App, the product you bought, the dates and status of the subscription, and basic technical information such as your device type, operating system, App version, and language and currency settings. We do not ask RevenueCat to collect an advertising identifier, and it does not receive your name, your email address, your location, your payment details, or any health information. We can see that subscription record."
      }
     ],
     [
      {
       "t": "Neither the app store's purchase system nor RevenueCat receives the health, fitness or profile information you enter in the App."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The identifier is not your name or your email address, and we do not link it to you. If you sign in, the identifier we give RevenueCat is your Directive account's random account ID, so that your plan follows your account to your other devices. It contains no name, email address or health information."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A free trial, where one is offered, is provided by the app store. The app store and RevenueCat tell the App when the trial ends, and when a yearly plan is due to renew, so that the App can show you how many days are left and remind you beforehand. Those reminders are created on your phone; nothing is sent to us to make them."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Apple's privacy policy: https://www.apple.com/legal/privacy/"
      }
     ],
     [
      {
       "t": "Google's privacy policy: https://policies.google.com/privacy"
      }
     ],
     [
      {
       "t": "RevenueCat's privacy policy: https://www.revenuecat.com/privacy"
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5. The App: when information leaves your device"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Only when you choose to send it. The App can create:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "a "
      },
      {
       "t": "backup file",
       "b": true
      },
      {
       "t": " holding all of your Directive data,"
      }
     ],
     [
      {
       "t": "a "
      },
      {
       "t": "PDF report",
       "b": true
      },
      {
       "t": " of your history (in versions labeled for a doctor, a trainer or a nutritionist),"
      }
     ],
     [
      {
       "t": "a "
      },
      {
       "t": "spreadsheet (CSV) file",
       "b": true
      },
      {
       "t": " of your history,"
      }
     ],
     [
      {
       "t": "a "
      },
      {
       "t": "calendar file",
       "b": true
      },
      {
       "t": " of your training schedule."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Each opens your device's share sheet. You decide whether to send or save the file, and where. Once you share or save a file, it is governed by the service or the person you gave it to, not by this policy."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "About the backup file.",
      "b": true
     },
     {
      "t": " It contains everything you have entered or imported, including your health details. It is "
     },
     {
      "t": "encrypted with a password you choose",
      "b": true
     },
     {
      "t": " when you save it, using AES-256 encryption, and it cannot be read or restored without that password. We do not keep the password and cannot recover it: if you lose it, the backup cannot be opened. Choose a long password, and store the file somewhere only you can open."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "About the other files.",
      "b": true
     },
     {
      "t": " The PDF report, the spreadsheet and the calendar file are "
     },
     {
      "t": "not encrypted",
      "b": true
     },
     {
      "t": ": anyone who can open one can read it. Before it creates a report or a spreadsheet, the App tells you so and asks you to confirm. For the calendar file, the App tells you once, when you set up the App, and asks you to confirm then. Treat these files like any private document."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "About cycle information in reports.",
      "b": true
     },
     {
      "t": " Cycle information is left out of PDF reports unless you switch it on for that report."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Notices from our website.",
      "b": true
     },
     {
      "t": " The App also checks a small file on our website for notices, such as an available update or a paused feature. The check sends nothing about you; like any website visit, our website host sees your device's internet address."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5A. The App: barcode lookups and food searches"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Scanning a barcode and searching for a food by name are optional. The App never does either unless you start it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When you scan a barcode, the App first looks for that product among the foods you have already saved on your phone. If it is there, nothing is sent anywhere."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If it is not there, the App sends the barcode number to Open Food Facts (openfoodfacts.org), a free food database run by a non-profit organization based in France, and asks for that product's nutrition facts. If Open Food Facts does not have the product, the App sends the barcode number to USDA FoodData Central, the U.S. Department of Agriculture's public food database. That request contains the barcode number. Like any internet request, it also shows Open Food Facts the internet (IP) address of your device and basic technical details of the request. It contains nothing else: not your name, not anything else you have entered in the App, and not what or how much you ate."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Searching for a food by name works the same way: when you type or say a food's name in the food search, or press Search on the keyboard, the words are sent to Open Food Facts and to USDA FoodData Central to find matching foods. Nothing else you have entered is sent, and your voice never leaves your phone. Searching only the foods saved on your phone sends nothing. Directive does not receive or keep the words you search or the barcodes you scan; they go only to these food databases, to find the food."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A barcode identifies a product, not a person. But a food you choose to look up can say something about your diet, so we treat barcode lookups and food searches as part of your health information. They are described in our Consumer Health Data Privacy Policy. The App asks for your agreement separately, in its own box when you set the App up, or, if you leave that box unticked, the first time you scan. You can withdraw that agreement at any time in the App's Settings."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The result is shown to you to check and correct, and is saved only on your phone. We do not receive it, and we keep no record of what you scan or search. Open Food Facts handles the request under its own privacy policy, which you can read at openfoodfacts.org. Product data is made available by Open Food Facts under the Open Database License. USDA FoodData Central is run by the U.S. Department of Agriculture, and its food data is in the public domain."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5B. The App: video briefings"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App includes short video briefings that explain how its features work. Watching one is optional."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A briefing is not stored in the App. When you choose to play one, the App streams it from our video host, Bunny (BunnyWay d.o.o.), and it is not saved on your phone. To deliver the video, the host receives the request for that video and, like any internet request, the internet (IP) address of your device and basic technical details of the request. Nothing else is sent: nothing you have entered in the App, and no account details."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Which briefing you choose to watch can say something about your health interests, so we treat video viewing as possible health information. It is described in our Consumer Health Data Privacy Policy, and the App asks for your agreement before the first briefing plays. You can withdraw that agreement at any time in the App's Settings."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The video host acts only on our behalf, as our processor, to deliver the video. We do not sell this information, and neither we nor the host use it for advertising. We do not use it to identify you or to build a record of what you watch."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5C. The App: monthly research summaries (only if you opt in)"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose to, the App can send a general summary of how your plan is progressing once a month, to help us make Directive's calculations more accurate. It is off unless you turn it on (at setup, or in Settings > Preferences), there is no reward for turning it on, and the App works the same either way."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What a summary contains:",
      "b": true
     },
     {
      "t": " your plan type, sex, an age band (such as 40-49), a height band, a starting-weight band, and, for up to the last 12 weeks, figures such as your weekly trend and predicted change as a percentage of body weight, how many days you logged, your logged calories compared with your target, rounded step and calorie figures, how many workouts you completed, and whether features such as Cruise Control were in use."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What it never contains:",
      "b": true
     },
     {
      "t": " your name, email, account or device identifiers, exact weights, individual foods, dates or times, menstrual cycle or menopause information, medication information (including GLP-1 use), heart rate, sleep, body measurements or anything you type in your own words."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "How it is sent and kept:",
      "b": true
     },
     {
      "t": " each month's summary is sent under a new random code that is not linked to you, your account or your device, so one month's summary cannot be connected to another. Summaries are stored by our database provider, Supabase, acting on our behalf, in the United States. The request shows Supabase your device's internet (IP) address; we do not store it with the summary, though Supabase's own systems may log it briefly. Summaries are deleted at the start of the following month. We keep only group totals that cannot be linked to anyone, and we will not try to identify any person from a summary."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Your choices:",
      "b": true
     },
     {
      "t": " turning this off in Settings > Preferences stops any further summaries. \"Delete what I've shared\" deletes this month's summary."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5D. The App: beta data sharing (TestFlight testers who agree to it)"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you test a beta version of the App through TestFlight, we may ask you to send us a copy of your Directive data so we can check and improve the App's calculations. You first agree to this once in Settings > Preferences (\"Allow sending my data to Directive (beta)\"), and a copy is then sent only when you tap Send now. It is not available in the version of the App sold in the App Store or Google Play."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What is sent:",
      "b": true
     },
     {
      "t": " every day you have logged in the last 30 days (weigh-ins, foods, workouts, steps, sleep, resting heart rate and body measurements), your weekly updates and check-in answers from those 30 days, your profile and plan (sex, age, height, weights, goal, pace, dietary style and training plan), your saved foods, meals and recipes, and the App's version number and your phone type."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What is never sent:",
      "b": true
     },
     {
      "t": " your name, email, photo, device or advertising identifiers, purchase information, consent records, date of birth, whether you take a GLP-1 medication, or menstrual cycle and menopause information."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When and how:",
      "b": true
     },
     {
      "t": " only when you tap Send now. Each copy is sent over HTTPS under a new random code and stored by Supabase, acting on our behalf, in the United States, in a private area only Directive's team can open. The request shows Supabase your device's IP address; we do not store it with your data, though Supabase's own systems may log it briefly."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "How long we keep it:",
      "b": true
     },
     {
      "t": " each copy is deleted automatically within 24 hours of arriving. We use it only to check and improve the App and do not sell or share it. You can withdraw at any time by switching it off in Settings, and nothing can be sent after that. To have a copy deleted sooner, email privacy@directivefitness.com with the reference shown in Settings."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5E. The App: sharing recipes, meals and foods"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you share a recipe, meal or food you created, the App sends that item (its name, servings, ingredients, amounts and nutrition figures) to our server and gives you a code and a link. Anyone with the code or link can view and copy that item; they do not see who shared it. If you add photos to a recipe or meal and then share it, the App removes their location and other hidden details, makes them smaller, and sends them to our server with the shared item. Anyone with the item's link can see the photos. Photos you do not share stay on your phone. We keep a shared item until you delete your account, and we then delete your shared items and their photos. We do not receive your logs, weights, targets or other health information when you share."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you write a food, meal or recipe to an NFC tag, the tag holds that item's name and nutrition figures, and anyone who taps it can read them. It holds nothing about you."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5F. The App: Flight Crew"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you link with someone in Flight Crew, the App sends our server a short daily summary they can see: whether you were within range of your daily calorie target that day, how many days this week you were, how many workouts you logged this week against your own weekly plan, your plan's mode (for example Cut or Cruise), your first name and, only if you turn it on, your percent of progress toward your goal. The people you link with also see when you joined. If someone checks in on you, your one-tap answer is shared with them. It never includes your weight, calorie numbers or foods, and nothing read from Apple Health or Health Connect is sent; the workout counts and plan mode come from what you log in the App. Only people you are linked to can see it. We keep each day's summary for 31 days, and delete all of it when you delete your account. You can remove a link at any time."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5G. In-App Bug Reports & Feedback"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When you voluntarily submit a bug report, food search issue, or feature suggestion through Directive’s in-app feedback form, we collect only the information you choose to send:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Submission Content & Optional Email:",
       "b": true
      },
      {
       "t": " Your message text, selected feedback category, and (if provided) your email address so we can follow up on your request."
      }
     ],
     [
      {
       "t": "User-Selected Screenshots:",
       "b": true
      },
      {
       "t": " If you choose to attach an image, Directive uses your device’s native system photo picker to access only the specific screenshot you select—never your broader photo library."
      }
     ],
     [
      {
       "t": "Technical Diagnostics:",
       "b": true
      },
      {
       "t": " Basic app state metadata (app version, device OS, active screen, and general configuration settings) to help reproduce technical issues. Directive "
      },
      {
       "t": "never",
       "b": true
      },
      {
       "t": " automatically attaches your food diary, body weight history, or Apple Health / Health Connect data to feedback submissions."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Feedback submissions are processed securely via our cloud infrastructure providers solely for troubleshooting and product improvement, are never sold or used for advertising, and are deleted once resolved (or within 90 days)."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "6. The App: your device's own backups"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App's data is included in your device's own backups (for example, iCloud Backup on an iPhone, or a backup to your computer) if you have those turned on. This is what lets your data return when you restore or replace your device. Those backups are made, stored and protected by the company that makes your device and by you, under your own account with them. We have no access to them."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you would rather your Directive data were not included in your device's cloud backup, you can switch Directive off in your device's backup settings, in the list of apps included in the backup."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "On iPhone, the App also keeps one encrypted copy of your data in the App's own folder in your iCloud Drive, so that you can restore it if you delete the App or change phones. The copy is encrypted on your phone before it is saved, with a key kept in your iCloud Keychain; Apple stores it as part of your iCloud account, and we cannot read it or access it. It is updated when you open the App. If you are not signed in to iCloud, or iCloud Drive is off, no copy is made. \"Delete all my data\" in the App's Settings also deletes this copy."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "7. The App: beta testing"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you take part in the beta, you install the App through your app store's beta testing service (Apple's TestFlight on iPhone). That service collects information about how the beta runs, such as crash reports and how often it is used, and shares it with us so that we can fix problems. If you send feedback or a screenshot through it, we receive it together with the email address you used to join. The service handles this under its own privacy policy. It does not include your health information unless you put it in a screenshot or a message you send us. Separately, if you agree to it, you can send us a copy of your recent data (section 5D)."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "8. The Website"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Charter applications.",
      "b": true
     },
     {
      "t": " If you apply for Charter Access on the Website, we collect your email address and the answers you choose or write. We use them only to manage the Charter intake and to contact you about Directive. They are stored in a private database that only we can access. The application is also sent to us by email."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Support messages.",
      "b": true
     },
     {
      "t": " If you use the support form or email us, we receive your email address and your message, and we use them to reply."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Service providers.",
      "b": true
     },
     {
      "t": " To run the Website we use Cloudflare to host it and to deliver email sent to our @directivefitness.com addresses, Supabase to store applications, and Resend to send the form emails, including the automatic reply you receive after applying. They process the information above on our behalf and may not use it for their own purposes. Like any website host, Cloudflare records standard technical information about each visit, such as your IP address, browser type and the time of the request, for security and to keep the site running. We keep the data for all of our apps in one Supabase project. Each app's information is kept in its own separate section and protected so that only that app, acting for you, can read it; using one of our apps does not give another of our apps access to your information."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Cookies and tracking.",
      "b": true
     },
     {
      "t": " The Website does not use advertising cookies or analytics, and it does not track you across other sites."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "How long we keep it.",
      "b": true
     },
     {
      "t": " We keep Charter applications until the Charter program ends and for one year after that, or until you ask us to delete yours, whichever comes first. We keep support messages for two years after your request is resolved, so that we have a record of what was asked and answered, unless a longer period is required by law. You can ask us to delete your information at any time, as described in section 12."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "9. What we never do"
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "We never sell your personal information."
      }
     ],
     [
      {
       "t": "We never share it for advertising, including cross-context behavioral advertising."
      }
     ],
     [
      {
       "t": "We never give health information to data brokers."
      }
     ],
     [
      {
       "t": "We never use health information, including anything read from your device's health service, for advertising, marketing or any purpose other than providing the App's features to you and, if you choose to share them, improving its calculations (sections 5C and 5D)."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "10. Security"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We use reasonable technical and organizational safeguards to protect your information. The information in the App is stored only in the App's private storage on your device, which other apps cannot read, and is protected by the device's built-in encryption when the device is locked with a passcode, Face ID, fingerprint or your device's equivalent. The App sends your health information to us only if you choose to share a research summary or a beta copy (sections 5C and 5D). It connects to the internet only for purchases, the barcode lookups and food searches you start, the video briefings you choose to play, and those summaries and copies, and all of these use encrypted HTTPS. The backup file the App can create is encrypted with AES-256 and a password you choose (section 5). Because this protection depends on your device being locked, keep it protected with a passcode."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Website information is sent over an encrypted connection (HTTPS) and stored with providers that restrict access. No system is completely secure, and we cannot guarantee absolute security. Health information in the App is held only on your device, not by us, apart from the summaries and copies you choose to share (sections 5C and 5D). If we learn of a security breach affecting personal information we do hold, such as Charter applications, support messages, research summaries or beta copies, we will notify you and any authorities as required by applicable law, without unreasonable delay."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "11. Keeping and deleting your information"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "In the App.",
      "b": true
     },
     {
      "t": " Your information stays on your device until you delete it. \"Delete all my data\" in the App's Settings erases everything the App stored on the device, and so does deleting the App. Copies you made yourself (a backup file, a report, a spreadsheet) and your device's own backup are yours to delete. Apart from any summary or beta copy you chose to share (deleted as sections 5C and 5D say), we hold no copy of the information in the App, so we cannot recover it for you."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Subscription records.",
      "b": true
     },
     {
      "t": " RevenueCat and the app store keep records of purchases. To ask about or delete a RevenueCat record, email us at privacy@directivefitness.com. We will tell you how to find the identifier for your installation so that we can locate the record."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "On the Website.",
      "b": true
     },
     {
      "t": " To see, correct or delete your Charter application or a support message, email privacy@directivefitness.com. We will acknowledge your request within 10 business days and respond within 30 days."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "12. Your choices and rights"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Depending on where you live, you may have the right to know what personal information a business holds about you, to get a copy of it, to correct it, to delete it, and not to be discriminated against for using those rights."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "For information in the App, you can do all of these yourself: view and edit it in the App, export it (the backup file or the spreadsheet), or delete it with \"Delete all my data\" in the App's Settings or by deleting the App."
      }
     ],
     [
      {
       "t": "To withdraw your consent",
       "b": true
      },
      {
       "t": " to the App handling your health information, use \"Withdraw health data consent\" in the App's Settings. The App asks whether you also want to delete your data, and you can do both in one step. It then stops and shows the consent screen until you consent again. If you choose to keep your data, it stays on your device until you delete it with \"Delete all my data\"."
      }
     ],
     [
      {
       "t": "For Website information or a subscription record, email privacy@directivefitness.com. We will acknowledge your request within 10 business days and respond within 30 days. We may need to confirm that the request is from you."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If we decline a request, you may ask us to reconsider by replying to our response. You may also contact the attorney general of your state."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We do not sell or share personal information as those terms are defined in California law, and we do not use sensitive personal information for any purpose other than providing the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "13. Age and children's privacy"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App and the Website are intended for use by adults aged 18 and over. The App requests a standardized age-bracket signal from your device's operating system or app store (Apple's Declared Age Range on iPhone, Google Play's Age Signals on Android) to confirm your age range, asks for a date of birth as a secondary measure, and refuses access to anyone younger than 18. We treat the received age signal as the primary indicator of age for compliance with California privacy laws. The signal is an age range, not your exact age or date of birth. We use it only for this check: we do not store it, and we do not share it with anyone. If your device does not provide a signal, or you choose not to share it, the App relies on the date of birth you enter."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We do not knowingly collect personal information from anyone under 18, including children under 13. If we learn that a child under 13, or anyone under 18, has sent us personal information through the Website, we will delete it promptly and will not retain it. Information entered in the App is stored only on the device and is not held by us; it can be erased with \"Delete all my data\" in the App's Settings, or by deleting the App."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Parents or guardians with questions, or who wish to review or delete their child's information, may contact us at Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505, or by email at privacy@directivefitness.com."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "14. Not medical advice"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is an informational tool designed to assist with personal fitness, nutrition planning, and macro-tracking. It does not provide medical advice, diagnosis, or treatment. Our Terms of Service explain this in full."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "15. Where information is processed"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Your information is stored on your phone. The limited information described in this policy that leaves your phone is processed in the United States, except that barcode lookups are answered by Open Food Facts, a non-profit organization based in France, and video briefings are delivered by Bunny (BunnyWay d.o.o.), a company based in Slovenia, from the server nearest to you. Your account, shared items, Flight Crew summaries, feedback, research summaries and beta copies are stored by Supabase in the United States. The App is offered in the United States and Canada. If you live in Canada, you can ask us for access to, or correction of, the personal information we hold about you at privacy@directivefitness.com, and you may complain to the Office of the Privacy Commissioner of Canada or, in Quebec, the Commission d'accès à l'information."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "16. Features planned for later"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We plan to add, in later versions:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Direct sign-in to Google Health",
       "b": true
      },
      {
       "t": ", so that Fitbit and Google Health data can be read without going through your device's health service. This would involve signing in with your Google account, and Google supplying the data you approve."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This does not exist today. Before it is switched on, we will update this policy and ask for your permission in the App."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "17. Changes to this policy"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When we change this policy we will update the date at the top. If a change affects how health information is handled, or is otherwise significant, we will tell you in the App or on the Website before it takes effect. If the Consumer Health Data Privacy Policy changes in a material way, the App asks for your consent again before the change applies to you."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "18. Contact"
   },
   {
    "k": "lines",
    "lines": [
     [
      {
       "t": "Directive LLC"
      }
     ],
     [
      {
       "t": "952 Winchester Rd, Unit #308, Lexington, KY 40505"
      }
     ],
     [
      {
       "t": "Privacy questions and requests: privacy@directivefitness.com"
      }
     ],
     [
      {
       "t": "Support: support@directivefitness.com, or the support form at directivefitness.com/support"
      }
     ]
    ]
   }
  ]
 },
 "health": {
  "title": "Consumer Health Data Privacy Policy",
  "updated": "December 18, 2026",
  "blocks": [
   {
    "k": "p",
    "s": [
     {
      "t": "Effective:",
      "b": true
     },
     {
      "t": " December 18, 2026."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This policy supplements our Privacy Policy. It is for residents of Washington State, Nevada, California and other places with consumer health data laws, and it describes how Directive handles consumer health data."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Notice at Collection"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The app processes consumer health data to provide fitness and nutrition services. We obtain your express, affirmative consent before any such processing begins. This policy serves as our Notice at Collection, detailing that we process health-related sensitive personal information solely for the purpose of providing the app's features and, only if you opt in, improving its calculations. We do not sell this data. We do not share it, except in the ways described under \"Sharing\" below, each of which happens only when you choose it: a barcode lookup or a food search, sent to the Open Food Facts and USDA FoodData Central food databases; a video briefing, requested from our video host, Bunny; and, only if you opt in, a monthly research summary or a beta copy of your data, sent to our database provider, Supabase. Apart from those summaries and copies, your health data stays on your phone and is not sent to our servers. It is kept until you delete it in the app or delete the app."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "The health data we collect, and where it comes from"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We collect the following categories of consumer health data: body weight and target weight, body measurements (waist, neck, hip) and a body-fat estimate calculated from them, height, date of birth and sex, the food and drink you log (calories, protein, carbohydrate, fat, alcohol and fluids), including packaged foods you look up by scanning a barcode (the product's barcode number, name and nutrition facts) and the words you type or say to search for a food, and, if you turn it on, calories eaten as recorded by other apps in your device's health service, workouts (type, duration and intensity), steps, resting heart rate and sleep data, and, only if you choose to enter them, menstrual cycle dates, cycle length and period length, menopause status, and GLP-1 or other appetite-modulating medication use. If you choose to watch the app's video briefings, which briefing you play is also treated as consumer health data, because it may suggest a health interest."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This data is sourced directly from you (what you type into the app) and, if you choose to connect it, from your device's health service (Apple Health on iPhone, Health Connect on Android), from which the app reads only body weight, step count, sleep, resting heart rate, workouts and, if you turn it on, calories eaten as recorded by other apps; and, if you choose to scan a barcode or search for a food, from the Open Food Facts and USDA FoodData Central databases, which supply the food's name and nutrition facts. The app never reads body fat, lean body mass or body mass index from your device's health service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Local processing only"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "All of this information is collected and stored only on your own phone. It is not transmitted to Directive, and Directive has no access to it, except the research summaries, beta copies, Flight Crew summaries and feedback you choose to share. We do not store or maintain consumer health data from the app on any external systems or cloud infrastructure under our control, except what you choose to share, for the times described under \"Sharing\". The only things that leave your phone, other than at your direction in a file or a backup, are described under \"Sharing\" below. On iPhone, an encrypted copy is also kept in your own iCloud Drive (see the Privacy Policy); Apple holds it as part of your iCloud account and Directive cannot read it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you tap the microphone, the app uses your phone's microphone and its speech recognition, on your phone, to turn what you say into a food search or a workout entry. The app does not record or keep the audio, and does not send it anywhere."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Your consent"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Before you can enter any health information, the app shows a separate consent screen. It lists the information above and what it is used for, and nothing is entered, imported or started until you tap \"I CONSENT\". This consent is separate from any permission your phone itself asks for. The app records the date of your consent and the version of this policy. If you do not consent, the app cannot be used."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Scanning a barcode has its own, separate consent. When you set up the app it asks, in its own box apart from your agreement to our terms and policies, whether barcode lookups may send the barcode number to Open Food Facts (and, if not found there, to the USDA's FoodData Central); if you leave that box unticked, it asks the first time you choose to scan. If you do not agree, nothing is sent and you can still enter the food yourself."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Playing a video briefing has its own, separate consent too. Before the first briefing plays, the app explains that videos stream from our video host, Bunny, which receives your device's internet address and which video you are watching, and asks you to agree. If you do not agree, no video is requested."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Research summaries and beta data sharing each have their own, separate consent too: summaries are off unless you tick their box at setup or turn them on in Settings, and a beta copy is sent only after you agree once in Settings, each time you tap Send now."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Flight Crew sharing happens only with your consent, given in the app when you link with someone in Flight Crew; you can stop at any time by removing the link."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can change your mind about any of these at any time in the app's Settings."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If we make a material change to this policy, we will notify you in the app and ask for your consent again before the change applies to you. The app shows the consent screen again whenever the version of this policy changes."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can withdraw your consent at any time with \"Withdraw health data consent\" in the app's Settings. The app asks whether you also want to delete your data, and you can do both in one step. The app then stops until you consent again. If you choose to keep your data, it stays on your phone until you delete it with \"Delete all my data\" in the app's Settings."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "How it is used"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We process the Consumer Health Data categories listed above for the following purposes: to provide and maintain the app's functionality on your device; to calculate and display your personal fitness and nutrition metrics, such as weight trends and daily calorie and macronutrient targets; to produce your weekly review; to import data from your device's health service (Apple Health on iPhone, Health Connect on Android) at your direction; to look up the nutrition facts of a packaged food when you scan its barcode or search for a food by name; to play the video briefings you choose to watch; to create the backup, report, and spreadsheet files you request; and, only if you opt in, to make the research summaries and beta copies described under \"Sharing\". We use those only to improve the accuracy of the app's calculations, and we do not use Consumer Health Data to improve our products in any other way, for advertising, or for any other purpose."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Data retention criteria"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We retain Consumer Health Data only for as long as the App remains installed on your device, or until you erase it with \"Delete all my data\" in the App's Settings. Because data is stored locally on your phone, deleting the App deletes all Consumer Health Data stored within it. We do not maintain copies of your health data on our own servers, except a research summary (deleted at the start of the following month) or a beta copy (deleted within 24 hours of arriving) that you chose to share. Copies in your phone's own cloud or computer backup, and any backup file, report or spreadsheet you saved or sent, are under your control and are not deleted by deleting the App."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Sharing, and categories of third parties and affiliates"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We do not sell Consumer Health Data, and we will not do so. We do not share it with any affiliate."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We share the following kinds of information, each only when you choose it."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Barcode lookups and food searches.",
       "b": true
      },
      {
       "t": " Category of third party: public food databases (Open Food Facts, a non-profit organization based in France, and USDA FoodData Central, run by the U.S. Department of Agriculture). What is shared: the barcode number of a packaged food you scan (sent to USDA only if Open Food Facts does not have it), or the words you type or say to search for a food. Purpose: to return matching foods' names and nutrition facts to your phone. Barcode lookups also have their own, separate consent, described above."
      }
     ],
     [
      {
       "t": "Video briefings.",
       "b": true
      },
      {
       "t": " Category of recipient: a video hosting service that acts as our processor (Bunny, BunnyWay d.o.o., a company based in Slovenia). What is shared: which video you ask to play. Purpose: to deliver that video to your phone. The host acts only on our behalf and may not use the information for any other purpose."
      }
     ],
     [
      {
       "t": "Monthly research summaries (only if you opt in).",
       "b": true
      },
      {
       "t": " Category of third party: our database provider (Supabase), acting as our processor. What is shared: a de-identified summary of your plan type, sex, age band, height band and starting-weight band, and for up to the last 12 weeks your weekly trend and predicted change as a percentage of body weight, the days you logged, your logged calories compared with your target, rounded step and calorie figures, workouts completed, and whether features such as Cruise Control were in use. It never includes exact weights, individual foods, dates, cycle, menopause or medication information, heart rate, sleep or body measurements. Purpose: to improve the accuracy of the app's calculations. Kept: until the start of the following month; only group totals are kept after that."
      }
     ],
     [
      {
       "t": "Beta data sharing (TestFlight testers who agree to it).",
       "b": true
      },
      {
       "t": " Category of third party: our database provider (Supabase), acting as our processor. What is shared: from the last 30 days, your weigh-ins, foods, workouts, steps, sleep, resting heart rate and body measurements, your weekly updates and check-in answers, your profile and plan (sex, age, height, weights, goal, pace, dietary style and training plan), and your saved foods, meals and recipes. It never includes your date of birth, GLP-1 medication use, or menstrual cycle and menopause information. Purpose: to check and improve the app's calculations during the beta. Kept: 24 hours from arrival, then deleted automatically."
      }
     ],
     [
      {
       "t": "Flight Crew (only with the people you link with).",
       "b": true
      },
      {
       "t": " Category of recipient: the other Directive users you choose to link with, through our database provider (Supabase), acting as our processor. What is shared: a daily summary of whether you met your calorie target, this week's on-target days and logged workouts, your plan's mode, your first name and, if you choose, your percent progress toward your goal, and your one-tap answers to their check-ins. Nothing read from Apple Health or Health Connect is sent. Purpose: to let the people you choose follow your consistency. Kept: 31 days. You can stop at any time by removing the link."
      }
     ],
     [
      {
       "t": "Feedback you choose to send.",
       "b": true
      },
      {
       "t": " Category of third party: our database provider (Supabase), acting as our processor. What is shared: only what you put in a report: your message, the category, your email address if you give one, a picture if you attach one, and the diagnostics shown on the form, which include your current mission (such as a cut) and any protocol in use. Purpose: to answer you and fix the app. Kept: until resolved, and no longer than 90 days."
      }
     ],
     [
      {
       "t": "Your account.",
       "b": true
      },
      {
       "t": " Our database provider (Supabase), acting as our processor, stores your account. Your account holds no health data."
      }
     ],
     [
      {
       "t": "Recipes, meals and foods you share.",
       "b": true
      },
      {
       "t": " If you choose to share a recipe, meal or food you created, that item's name, ingredients, nutrition figures and any photos you added go to our server so others with its code or link can copy it. Your own logs and health measurements are not sent."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Each request also shows the recipient the internet (IP) address of your device, as any internet request does. For barcode lookups, food searches and video briefings, nothing else is sent; your voice never leaves your phone, and searching only the foods saved on your phone sends nothing. A food you look up, or a briefing you watch, may reveal something about your diet or your health interests, which is why we treat both as Consumer Health Data and ask for your separate consent first."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Health data otherwise leaves your phone only at your direction: in a file the app creates for you, or through your phone's own device backup if you have it turned on. The backup file the app creates is encrypted with a password you choose. The report, the spreadsheet and the calendar file are not encrypted. The app warns you and asks you to confirm before it creates a report or a spreadsheet, and asks you to confirm once, during setup, for calendar files."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Our subscription provider, RevenueCat, and the app store's purchase system (Apple's App Store or Google Play) do not receive Consumer Health Data. The companies that run our website do not receive Consumer Health Data from the app."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "The website"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The website at directivefitness.com does not ask for health data. If you choose to include health information in a Charter application or a support message, we use it only to respond to you, and you can ask us to delete it."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Your rights"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You have the right to confirm whether we collect, share, or sell your consumer health data and to access such data, including a list of all third parties and affiliates with whom we have shared or sold the data and an email address or other online mechanism to contact them. You also have the right to withdraw consent, to have your data deleted, to correct any inaccurate health data, and to limit our use and disclosure of your sensitive personal information. We have not sold your consumer health data. The only recipients are those named under \"Sharing\" above, and only for the features you chose: Open Food Facts (openfoodfacts.org), USDA FoodData Central (fdc.nal.usda.gov), Bunny (bunny.net) and Supabase (supabase.com), which acts as our processor, and the people you link with in Flight Crew. You can contact each of them here: Open Food Facts, https://world.openfoodfacts.org/contact; USDA FoodData Central, https://fdc.nal.usda.gov/contact; Bunny, https://bunny.net/privacy/; Supabase, privacy@supabase.com or https://supabase.com/privacy. The people you link with in Flight Crew see your Flight Crew summary in the app; you can remove a link at any time."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "In the app, you control your data. You can view and edit it within the app, switch cycle tracking off, withdraw your consent in the app's Settings, and withdraw the health service's permission in your phone's settings. To delete the data stored in the app, use \"Delete all my data\" in the app's Settings, or delete the app. Three things are not removed by either, and are under your control: (1) your phone's own cloud or computer backup, which may include the app's data until that backup is replaced or deleted; (2) any backup file, report or spreadsheet you created and saved or sent; and (3) data held in your device's health service (Apple Health on iPhone, Health Connect on Android). Directive only reads from that service and never writes to it, so nothing of ours is stored there. Your account holds no health data, and we store no health data on our servers except what you chose to share (research summaries, beta copies, Flight Crew summaries and feedback); deleting your account in the app's Settings deletes it. \"Delete what I've shared\" in Settings deletes this month's summary (earlier months are already deleted). A beta copy is deleted within 24 hours, or sooner if you email privacy@directivefitness.com with the reference shown in Settings, and switching beta sharing off stops any further copies."
      }
     ],
     [
      {
       "t": "For anything you sent us through the website, email privacy@directivefitness.com. We will acknowledge your request within 10 business days and respond within 30 days. If we decline your request, you may appeal by replying to our response, and we will answer within 45 days. If your appeal is declined, you may contact your state's attorney general. Washington residents: www.atg.wa.gov/file-complaint."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "California Confidentiality of Medical Information Act (CMIA)"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "To the extent the California Confidentiality of Medical Information Act (Cal. Civ. Code Section 56 et seq.) applies to the app, we comply with it. We do not disclose your medical information, including reproductive health information such as menstrual cycle details, to any third party: it is stored only on your device and we have no access to it. The barcode lookups, food searches and video streams described under \"Sharing\" above happen only when you choose them and contain none of the information you have entered, other than the words of a search. Research summaries and beta copies are sent only if you opt in, only to our processor, and never contain menstrual cycle or menopause information. If that ever changed, we would first obtain your authorization as Section 56.11 requires, unless the disclosure is otherwise required by law. The app contains no advertising or tracking technology, and it does not send your information to any artificial intelligence service. It contacts no outside service other than those named in this policy. Cycle information is left out of the reports you create unless you choose to include it."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Contact"
   },
   {
    "k": "lines",
    "lines": [
     [
      {
       "t": "Directive LLC"
      }
     ],
     [
      {
       "t": "952 Winchester Rd, Unit #308, Lexington, KY 40505"
      }
     ],
     [
      {
       "t": "privacy@directivefitness.com"
      }
     ]
    ]
   }
  ]
 }
};

/** The day the versions in LEGAL take effect, or "" when no change is pending. */
export const LEGAL_EFFECTIVE: string = "December 18, 2026";

/** The versions in force until LEGAL_EFFECTIVE (shown on the "/previous" pages); empty when no change is pending. */
export const LEGAL_PREVIOUS: Partial<Record<"terms" | "privacy" | "health", LegalDoc>> = {
 "terms": {
  "title": "Terms of Service",
  "updated": "October 13, 2026",
  "blocks": [
   {
    "k": "p",
    "s": [
     {
      "t": "These changes take effect on November 16, 2026.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "These Terms are an agreement between you and Directive LLC, a Kentucky limited liability company (\"Directive\", \"we\", \"us\"). They cover the Directive mobile app (the \"App\") and the website at directivefitness.com (the \"Website\"). Together we call them the \"Service\"."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App is available for iPhone and for Android phones."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You agree to these Terms and to our Privacy Policy when you tick the box in the App that says you agree, when you join the beta test, or when you submit an application or a message on the Website. If you do not agree, do not use the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "1. Who can use Directive"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is for adults. You must be at least 18 years old to use the Service. Before you can use the App you are asked to consent to it handling your health information on your device; without that consent the App cannot be used, and you can withdraw it at any time in the App's Settings. The App requests an age-range signal from your device's operating system or app store, asks for your date of birth as a second measure, and will not continue for anyone under 18."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App is offered in the United States. If you use it elsewhere, you are responsible for following your local law."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "2. Health and safety: please read this"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is an informational tool designed to assist with personal fitness, nutrition planning, and macro-tracking. It does not provide medical advice, diagnosis, or treatment. Always consult a qualified physician or healthcare professional before beginning any new diet, caloric deficit program, or exercise regimen, particularly if you are managing a medical condition, taking prescription medications such as GLP-1 agonists, or experiencing rapid weight changes.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The Service's calculations are based on general nutritional formulas. They have not been clinically validated, including for people with medical conditions or people using medications that affect appetite, weight or metabolism."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "California notice (Business and Professions Code section 2068): NOTICE: State law allows any person to provide nutritional advice or give advice concerning proper nutrition—which is the giving of advice as to the role of food and food ingredients, including dietary supplements. This state law does NOT confer authority to practice medicine or to undertake the diagnosis, prevention, treatment, or cure of any disease, pain, deformity, injury, or physical or mental condition and specifically does not authorize any person other than one who is a licensed health practitioner to state that any product might cure any disease, disorder, or condition."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is not a medical device. It is not intended to diagnose, treat, cure or prevent any disease or condition."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What the App gives you are estimates. Your calorie and macronutrient targets, your weight trend, your body-fat estimate, your projected dates and every recommendation are calculated from the figures you enter or import and from general formulas. They can be wrong for you. The App does not know your medical history."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App advises; you decide. It includes settings that produce a large calorie deficit, including a short-term mode called Afterburner. The App may warn you about such a setting, but it will not stop you from choosing it. A recommendation in the App is never an instruction, and nothing changes in your plan unless you choose it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Do not use Directive to restrict your eating, to lose weight, or to increase your training without first getting the approval of a qualified healthcare professional if any of these apply to you:",
      "b": true
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "you are pregnant, trying to become pregnant, or breastfeeding;"
      }
     ],
     [
      {
       "t": "you have, or have had, an eating disorder or disordered eating;"
      }
     ],
     [
      {
       "t": "you have diabetes, heart, kidney or liver disease, or any other condition affected by diet or exercise;"
      }
     ],
     [
      {
       "t": "you take prescription medication, including GLP-1 or other appetite-modulating medication;"
      }
     ],
     [
      {
       "t": "you are underweight, or you have been told by a healthcare professional not to lose weight."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Stop and seek medical help if you feel faint, dizzy or unwell, or if you have chest pain or trouble breathing during exercise. In an emergency, call 911."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A report created by the App, including one labeled for a doctor, trainer or nutritionist, is a summary of the figures you entered. It is not a medical record and it is not a diagnosis."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "YOU USE THE SERVICE AT YOUR OWN RISK. YOU ARE RESPONSIBLE FOR YOUR OWN DECISIONS ABOUT DIET, EXERCISE, MEDICATION AND HEALTH. YOU UNDERSTAND THAT CHANGING YOUR DIET, LOSING OR GAINING WEIGHT, AND EXERCISING CARRY INHERENT RISKS, INCLUDING THE RISK OF INJURY AND ILLNESS, AND YOU VOLUNTARILY ASSUME THOSE RISKS. TO THE FULLEST EXTENT ALLOWED BY LAW, YOU RELEASE US FROM ALL CLAIMS FOR PERSONAL INJURY, ILLNESS OR ANY OTHER HEALTH OUTCOME ARISING FROM YOUR USE OF THE SERVICE, INCLUDING CLAIMS ARISING FROM OUR OWN NEGLIGENCE. THIS RELEASE DOES NOT APPLY TO OUR GROSS NEGLIGENCE, RECKLESSNESS OR INTENTIONAL MISCONDUCT, OR TO ANY LIABILITY THAT CANNOT BE RELEASED BY LAW.",
      "b": true
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "3. Your data stays on your device"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App has no accounts and no sign-in. Everything you enter is stored on your own device. We do not hold a copy, and the App does not send it to us."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Information leaves your device only in the ways our Privacy Policy describes: a file you choose to create and share; your device's own backup, if you have it turned on; the subscription record kept by the app store and by our subscription provider once paid plans are available, which contains no health information; the barcode number of a packaged food, sent to the Open Food Facts database when you choose to scan it; the request for a video briefing, sent to our video host when you choose to play one; and what your app store's beta testing service collects during the beta."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "That means:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "If you delete the App, use \"Delete all my data\" in its Settings, or lose, reset or replace your device, your data is gone unless you kept a backup.",
       "b": true
      },
      {
       "t": " We cannot recover it for you."
      }
     ],
     [
      {
       "t": "The App lets you save a backup file and restore from it. The file is encrypted with a password you choose. "
      },
      {
       "t": "We do not keep that password and cannot recover it: if you lose it, the backup cannot be opened.",
       "b": true
      },
      {
       "t": " Keeping the file and its password safe is your responsibility."
      }
     ],
     [
      {
       "t": "Other files the App can create for you (a report, a spreadsheet, a calendar file) are not encrypted. Anyone who can open one can read it."
      }
     ],
     [
      {
       "t": "You are responsible for the accuracy of what you enter, and for keeping your own device secure."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Our Privacy Policy explains this in full."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "4. Your license to use the App"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We give you a personal, non-exclusive, non-transferable, revocable license to install and use the App on devices that you own or control (Apple-branded devices, if you got the App from Apple's App Store), for your own personal, non-commercial use, as allowed by the rules of the app store you got it from, including Apple's Usage Rules in the Apple Media Services Terms and Conditions. The App is licensed to you, not sold. A subscription gives you access to paid features for as long as the subscription is active; it does not give you ownership of the App or of any part of it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You may not:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "copy, modify, or create derivative works from the App;"
      }
     ],
     [
      {
       "t": "reverse engineer or decompile the App, except where the law does not allow this restriction;"
      }
     ],
     [
      {
       "t": "sell, rent, lease, sublicense or redistribute the App;"
      }
     ],
     [
      {
       "t": "remove any proprietary notice;"
      }
     ],
     [
      {
       "t": "use the App or the Website in a way that breaks the law or harms us or anyone else;"
      }
     ],
     [
      {
       "t": "attempt to get around the App's subscription or feature limits."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5. Ownership"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The Service, including its software, design, text, graphics, calculations and the Directive name and logo, belongs to us or our licensors and is protected by law. These Terms do not give you any right in it other than the license in section 4."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The information you enter is yours."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you send us feedback, ideas or suggestions, you allow us to use them freely, without payment or obligation to you."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "6. The beta test"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Before public release, the App is offered as a free beta test through your app store's beta testing service (Apple's TestFlight on iPhone). If you take part:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "The beta is provided for testing. It may contain errors, lose data, change without notice, or stop working. Keep a backup file if your data matters to you."
      }
     ],
     [
      {
       "t": "Every feature is unlocked during the beta, and nothing is sold. "
      },
      {
       "t": "This is temporary.",
       "b": true
      },
      {
       "t": " When paid plans are introduced, some features will require a subscription, as described in section 7. Taking part in the beta does not give you a right to keep any feature free afterwards."
      }
     ],
     [
      {
       "t": "We may end the beta, or your access to it, at any time."
      }
     ],
     [
      {
       "t": "The beta testing service's own terms also apply to your use of the beta."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "7. Plans, the free trial and subscriptions"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This section applies once paid plans are available in the App."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Plans.",
      "b": true
     },
     {
      "t": " The App has a free plan, called Directive Free, and two paid plans, called Directive Cruise and Directive Pro. The features in each plan, and the price, are shown in the App before you subscribe. At the time of writing the prices in the United States are $2.99 a month for Directive Cruise and, for Directive Pro, $7.99 a month or $49.99 a year. Directive Cruise is paid by the month only. Directive Pro can be paid by the month or by the year: you choose in the App before you subscribe. We may change prices for new subscribers. We will not raise the price of a subscription you already have without clear notice between 7 and 30 days before the new price applies. The notice states the new price and how to cancel, and it is given by the app store and in the App. If you do not want to pay the new price, cancel before it applies and you will not be charged it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The free trial.",
      "b": true
     },
     {
      "t": " We offer a 14-day free trial of Directive Pro. The trial is provided by the app store you use (Apple's App Store or Google Play). You start it by choosing it in the App and confirming with that app store, using the payment method on your app store account. You are not charged when the trial starts. The trial applies to both ways of paying for Directive Pro, by the month or by the year, and not to Directive Cruise. "
     },
     {
      "t": "When the 14 days end, your subscription to Directive Pro begins on the plan you chose and renews automatically every month, or every year on the yearly plan, at the price shown, unless you cancel in your phone's subscription settings at least 24 hours before the trial ends.",
      "b": true
     },
     {
      "t": " If you cancel in time, you are not charged, you keep Directive Pro until the trial ends, and the App then moves to Directive Free. The trial is available once for each app store account. You do not have to start a trial: you can use Directive Free for as long as you like. If the App is allowed to send notifications, it reminds you about two days before the trial ends."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Subscriptions renew automatically.",
      "b": true
     },
     {
      "t": " A paid plan is a subscription taken out through your app store account (your Apple Account or your Google account) using the app store's in-app purchase. "
     },
     {
      "t": "Payment is charged to your app store account when you confirm the purchase. The subscription renews automatically every month, or every year on the yearly plan, at the price then in effect, until you cancel. To avoid being charged for the next period, cancel at least 24 hours before the end of the current period. Your app store account is charged for the renewal within 24 hours before the end of the current period.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Reminder before a yearly plan renews.",
      "b": true
     },
     {
      "t": " If you are on the yearly plan, the App reminds you 30 days before it renews. It shows a notice in the App and, if you allow notifications, sends one to your phone. The reminder states the plan, the renewal date, the price and how to cancel. The notice in the App has a \"Manage or cancel\" button that opens the app store's own page for your subscription, where you can cancel; tapping the notification on your phone opens the same page."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Right to cancel within 3 business days.",
      "b": true
     },
     {
      "t": " This right applies to every paid plan and to every user, wherever you live. The notice below is also shown in full in the App, on the screen where you subscribe."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You, the buyer, may cancel this agreement, without any penalty or obligation, at any time prior to midnight of the original contract seller's third business day following the date of this contract, excluding Sundays and holidays. To cancel this agreement, mail or deliver a signed and dated notice, or send a telegram which states that you, the buyer, are canceling this agreement, or words of similar effect. This notice shall be sent to: Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The date of this contract is the day you confirm a subscription, or a free trial, with your app store. You may also send the notice by email to support@directivefitness.com; any words that show you do not want to continue are enough. If you cancel in this way, you are refunded everything you paid for that subscription. Ask the app store for the refund first, because it took the payment (the links are under \"Refunds\" below). If the app store declines, email support@directivefitness.com and we will refund you directly, within 10 days of receiving your notice. Please also cancel the subscription in your device's subscription settings, so that the app store does not renew it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "How to cancel.",
      "b": true
     },
     {
      "t": " You can cancel at any time in your device's subscription settings. On an iPhone: open Settings, tap your name, then Subscriptions, then Directive, then Cancel Subscription. On Android: open the Google Play app, tap your profile picture, then Payments and subscriptions, then Subscriptions, then Directive, then Cancel subscription. Deleting the App does not cancel a subscription. When you cancel, you keep the paid features until the end of the period you have paid for."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Refunds.",
      "b": true
     },
     {
      "t": " Payments are processed by the app store you subscribed through (Apple's App Store or Google Play), and refund requests are handled under that app store's policies. Apart from the right to cancel within 3 business days described above, and a refund we owe you under section 11, we do not issue refunds ourselves. To ask for a refund of an App Store subscription, use Apple's refund page at reportaproblem.apple.com. To ask for a refund of a Google Play subscription, use Google Play's refund help page at support.google.com/googleplay/answer/2479637. You can cancel at any time in your device's subscription settings; canceling stops the next renewal. Except where the law requires it, payments are not refundable and we do not give refunds or credits for part of a subscription period. If the law where you live gives you a right to cancel and receive a refund, nothing in these Terms limits that right."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When a paid plan or the trial ends.",
      "b": true
     },
     {
      "t": " The features of that plan stop, and the App moves to Directive Free. If a Directive Pro program (a Targeted Refeed or Afterburner) is running at that moment, it ends, and the App goes back to calculating your ordinary daily targets. Your recorded data stays on your device; ending a plan deletes nothing."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Changing plans.",
      "b": true
     },
     {
      "t": " You can change between Directive Cruise and Directive Pro in your app store's subscription settings. The app store decides when the change takes effect and how any difference is charged."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "8. Charter applications on the Website"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The Website lets you apply for Charter Access by giving your email address and answering some questions. Charter Access is offered in limited groups. Applying records your place and your priority for the current intake; it does not guarantee access, a place in the beta, or any price or benefit. We may change the number of places or the timing at our discretion. You can withdraw your application at any time by emailing privacy@directivefitness.com."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "9. Changes to the Service"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We may add, change or remove features, and we may stop offering the App or the Website. If we remove a paid feature for which you have a current subscription, your remedy is to cancel the subscription, and you may ask the app store for a refund."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "10. Third-party services"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App can read information from your device's health service (Apple Health on iPhone, Health Connect on Android) if you allow it, and it uses the app store's in-app purchase and a subscription service called RevenueCat. If you choose to scan the barcode on a packaged food, the App looks the product up in Open Food Facts, a free database written by volunteers. Its entries can be incomplete or wrong, so the App shows you the numbers to check and correct before anything is logged. We are not responsible for the accuracy of that database. If you choose to play a video briefing, the App streams it from our video host, Bunny (BunnyWay d.o.o.). The briefings are general information, not advice for you personally, and section 2 applies to them. Other products you may use with it, such as a smart scale, a watch or a fitness tracker, are provided by other companies. We are not responsible for those products or for the accuracy of the data they produce."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "11. Ending these Terms"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can stop using the Service at any time by deleting the App. To end a subscription you must also cancel it as described in section 7."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We may suspend or end your access to the Service for a serious breach of these Terms. If we do, we refund any paid time that is left on your subscription. The refund is worked out by the day: the price you paid, multiplied by the days left in the billing period, divided by the days in that billing period. Sections 2, 5, 12 to 16 and 18 continue to apply after these Terms end."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "12. Disclaimer of warranties"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "THE SERVICE IS PROVIDED FOR INFORMATIONAL PURPOSES ONLY AND IS NOT MEDICAL ADVICE. THE SERVICE IS PROVIDED \"AS IS\" AND \"AS AVAILABLE\". TO THE FULLEST EXTENT ALLOWED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE ACCURATE, UNINTERRUPTED OR ERROR-FREE, THAT YOUR DATA WILL NOT BE LOST, OR THAT USING THE SERVICE WILL PRODUCE ANY PARTICULAR RESULT, INCLUDING ANY WEIGHT, BODY-COMPOSITION, FITNESS OR HEALTH RESULT.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Some states do not allow certain warranties to be excluded, so some of the above may not apply to you."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "13. Limitation of liability"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "TO THE FULLEST EXTENT ALLOWED BY LAW, WE WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF DATA, ARISING FROM OR RELATED TO THE SERVICE OR THESE TERMS, EVEN IF WE HAVE BEEN TOLD THAT SUCH DAMAGES ARE POSSIBLE. THIS LIMITATION DOES NOT APPLY TO LIABILITY ARISING FROM OUR GROSS NEGLIGENCE, RECKLESSNESS OR INTENTIONAL MISCONDUCT, OR TO ANY LIABILITY THAT CANNOT BE LIMITED BY LAW, INCLUDING LIABILITY FOR PERSONAL INJURY WHERE THE LAW DOES NOT ALLOW IT TO BE LIMITED.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "OUR TOTAL LIABILITY FOR ALL CLAIMS RELATED TO THE SERVICE OR THESE TERMS WILL NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID FOR THE APP IN THE 12 MONTHS BEFORE THE CLAIM AROSE, OR (B) US $100. THIS CAP DOES NOT APPLY TO LIABILITY ARISING FROM OUR GROSS NEGLIGENCE, RECKLESSNESS OR INTENTIONAL MISCONDUCT, OR TO ANY LIABILITY THAT CANNOT BE LIMITED BY LAW.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Some states do not allow certain limitations of liability, so some of the above may not apply to you. Nothing in these Terms limits liability that cannot be limited by law."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "14. Your responsibility to us"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "To the extent the law allows, you agree to cover our reasonable losses and costs, including legal fees, arising from a claim by someone else that results from your breach of these Terms or your misuse of the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "15. Governing law and disputes"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "These Terms are governed by the laws of the Commonwealth of Kentucky, without regard to its conflict-of-law rules."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you have a dispute with us, please contact us first at legal@directivefitness.com. We will try to resolve it informally within 60 days. If we cannot, any claim must be brought exclusively in the state or federal courts located in Fayette County, Kentucky, and you and we agree to the exclusive jurisdiction of those courts. Either of us may instead bring an individual claim in small claims court where you live, if it qualifies. Nothing in this section takes away any right the law of the place where you live gives you to bring a claim there."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "16. Terms required by Apple"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This section applies if you got the App from Apple's App Store."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "These Terms are between you and us, not Apple. Apple is not responsible for the App or its content."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Support.",
       "b": true
      },
      {
       "t": " We are solely responsible for support and maintenance of the App. Apple has no obligation to provide any."
      }
     ],
     [
      {
       "t": "Warranty.",
       "b": true
      },
      {
       "t": " If the App fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price, if any. To the fullest extent allowed by law, Apple has no other warranty obligation for the App."
      }
     ],
     [
      {
       "t": "Claims.",
       "b": true
      },
      {
       "t": " We, not Apple, are responsible for addressing any claims relating to the App, including product liability claims, claims that the App fails to conform to a legal requirement, and consumer protection or privacy claims."
      }
     ],
     [
      {
       "t": "Intellectual property.",
       "b": true
      },
      {
       "t": " If someone claims that the App infringes their intellectual property rights, we, not Apple, are responsible for dealing with that claim."
      }
     ],
     [
      {
       "t": "Legal compliance.",
       "b": true
      },
      {
       "t": " You confirm that you are not located in a country subject to a US Government embargo or designated as a \"terrorist supporting\" country, and that you are not on any US Government list of prohibited or restricted parties."
      }
     ],
     [
      {
       "t": "Third-party beneficiary.",
       "b": true
      },
      {
       "t": " Apple and its subsidiaries are third-party beneficiaries of these Terms. Once you accept these Terms, Apple has the right to enforce them against you as a third-party beneficiary."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "17. Changes to these Terms"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We may update these Terms. When we do, we will change the date at the top. If a change is material, we will give you notice before it takes effect, through a prominent notice in the App and on the Website, at least 30 days in advance unless the law requires the change sooner. When a material change takes effect, the App asks you to agree to the updated Terms before you continue using it. A change does not apply to a dispute that arose before it took effect. If you keep using the Service after a change takes effect, you accept the updated Terms. If you do not agree, stop using the Service and cancel any subscription."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "18. General"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If a court finds part of these Terms unenforceable, the rest remains in effect. If we do not enforce a term, that is not a waiver of it. You may not transfer your rights under these Terms; we may transfer ours as part of a sale or reorganization of the business. These Terms and the Privacy Policy are the entire agreement between you and us about the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "19. Contact"
   },
   {
    "k": "lines",
    "lines": [
     [
      {
       "t": "Directive LLC"
      }
     ],
     [
      {
       "t": "952 Winchester Rd, Unit #308, Lexington, KY 40505"
      }
     ],
     [
      {
       "t": "Legal questions: legal@directivefitness.com"
      }
     ],
     [
      {
       "t": "Support: support@directivefitness.com, or the support form at directivefitness.com/support"
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "California residents. Under California Civil Code section 1789.3, California users are entitled to the following consumer rights notice. The Service is provided by Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505, telephone 859-414-6943. The Website is free to use. The App's plans and prices are described in section 7. If you have a complaint about the Service, or want more information about using it, contact us at legal@directivefitness.com. You may also contact the Complaint Assistance Unit of the Division of Consumer Services of the California Department of Consumer Affairs in writing at 1625 North Market Blvd., Suite N 112, Sacramento, California 95834, or by telephone at (800) 952-5210."
     }
    ]
   }
  ]
 },
 "privacy": {
  "title": "Privacy Policy",
  "updated": "October 13, 2026",
  "blocks": [
   {
    "k": "p",
    "s": [
     {
      "t": "These changes take effect on November 16, 2026.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This policy explains what information Directive handles and what happens to it. It covers the Directive mobile app (the \"App\") and the website at directivefitness.com (the \"Website\"). Directive is published by Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505 (\"Directive\", \"we\", \"us\")."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "In this policy, \"personal information\" means information that identifies you, relates to you, or could reasonably be linked to you. It includes the health and fitness information described in sections 1 and 2. It does not include information that has been de-identified or combined so that it can no longer reasonably be linked to you."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App is available for iPhone and for Android phones."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "The short version"
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Everything you enter into the App, and everything it reads from your device's health service (Apple Health on iPhone, Health Connect on Android), is collected and stored only on your own device. The App does not transmit it to us, and we have no access to it. Your health information stays on your phone, except for two things that happen only if you allow them: a barcode lookup, when you scan a packaged food (section 5A), and a video stream, when you play a video briefing (section 5B). Your device's own backup may include your information, as explained in section 6. Please review our separate Consumer Health Data Privacy Policy for the categories of health data we process, our specific purposes for collecting it, and your rights to access or delete your information. It applies to every user, and it gives residents of Washington, Nevada, Connecticut and other states with specific health privacy protections the disclosures those laws require. We do not collect or process your consumer health data without your explicit, separate opt-in consent."
      }
     ],
     [
      {
       "t": "The App has no accounts and no sign-in, and we run no server that receives your App data."
      }
     ],
     [
      {
       "t": "The App contains no advertising and no analytics or tracking software. It makes no internet connection of its own except for three things: purchases, barcode lookups that you start, and video briefings that you choose to play. When paid plans are available, we use RevenueCat to manage subscriptions and process purchase-related data, as described in section 4 below. RevenueCat never receives your health information, and it is not started until you have given your consent."
      }
     ],
     [
      {
       "t": "We never sell your information. Health information is never used for advertising or marketing and is never given to data brokers."
      }
     ],
     [
      {
       "t": "If you buy a subscription, the app store you bought it from (Apple's App Store or Google Play) and our subscription provider, RevenueCat, process the purchase. They do not receive your health information."
      }
     ],
     [
      {
       "t": "The Website collects only what you type into its application form or support form."
      }
     ],
     [
      {
       "t": "Directive is for adults aged 18 and over."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "1. The App: information you enter"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "To work, the App asks for or lets you record:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Profile:",
       "b": true
      },
      {
       "t": " sex, height and date of birth."
      }
     ],
     [
      {
       "t": "Body data:",
       "b": true
      },
      {
       "t": " weight, target weight, and waist, neck and hip measurements, from which the App estimates your body fat."
      }
     ],
     [
      {
       "t": "Nutrition:",
       "b": true
      },
      {
       "t": " the food and drink you log, as calories, protein, carbohydrate, fat, alcohol and fluids."
      }
     ],
     [
      {
       "t": "Saved foods:",
       "b": true
      },
      {
       "t": " the foods you save, including any you added by scanning a barcode (the product's name, its barcode number and its calories, protein, carbohydrate and fat)."
      }
     ],
     [
      {
       "t": "Activity and recovery:",
       "b": true
      },
      {
       "t": " steps, workouts, resting heart rate and sleep."
      }
     ],
     [
      {
       "t": "Optional health details:",
       "b": true
      },
      {
       "t": " your menstrual cycle start dates, cycle length and period length; your menopause status; and whether you use a GLP-1 or other appetite-modulating medication."
      }
     ],
     [
      {
       "t": "Preferences and plans:",
       "b": true
      },
      {
       "t": " your goal, pace, dietary style, training schedule and planned events."
      }
     ],
     [
      {
       "t": "A profile photo",
       "b": true
      },
      {
       "t": ", if you choose one."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App uses this information for one purpose: to calculate and show your own figures, such as your weight trend, your calorie and macronutrient targets, and your weekly review."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App collects and stores this information only on your own device, in the App's own storage. The App does not transmit it to us, and we have no access to it. Nothing you enter is sent to anyone else, except the barcode number of a food you choose to scan (section 5A).",
      "b": true
     },
     {
      "t": " Your device's own backup may include it, as explained in section 6."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Your consent comes first.",
      "b": true
     },
     {
      "t": " Before you can enter any of this, the App shows a separate screen that lists the health information it collects and what it is used for, and asks for your consent. Nothing is entered, imported or started until you tap \"I CONSENT\". The App records the date of your consent and the version of the Consumer Health Data Privacy Policy you were shown. If that policy changes in a material way, the App asks for your consent again. If you do not consent, the App cannot be used."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The optional health details are optional. You can use the App without entering them, and you can switch cycle tracking off at any time in the App."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "2. The App: your device's health service"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose to connect your device's health service (Apple Health on iPhone, Health Connect on Android), the App asks your permission to "
     },
     {
      "t": "read",
      "b": true
     },
     {
      "t": " these, and only these:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "body weight,"
      }
     ],
     [
      {
       "t": "step count,"
      }
     ],
     [
      {
       "t": "sleep,"
      }
     ],
     [
      {
       "t": "resting heart rate,"
      }
     ],
     [
      {
       "t": "workouts."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App uses them to fill in your daily log so that you do not have to type the figures. They are stored on your device with the rest of your data."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "What the App does not do:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "It does not read body fat, lean body mass, body mass index or any other body-composition figure, even if your scale records one."
      }
     ],
     [
      {
       "t": "It does not write anything to your device's health service."
      }
     ],
     [
      {
       "t": "It does not send information from the health service to us or to any third party."
      }
     ],
     [
      {
       "t": "It does not use information from the health service for advertising, marketing or data mining, and it does not sell it."
      }
     ],
     [
      {
       "t": "The App does not use iCloud or any other cloud service to sync or store your data across devices. Your data, including anything read from your device's health service, is included in your device's own backup (for example, iCloud Backup on an iPhone) if you have that feature turned on. Section 6 explains this and how to turn it off."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A figure you type yourself is never replaced by an imported one."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You choose which of the five types the App may read, on your device's own permission screen. You can change or withdraw that permission at any time in your device's settings for the health service."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you use a fitness tracker, a smart scale or another product, you may be able to have that product share its data with your device's health service. Directive then receives the data through the health service, under the rules above. That sharing is controlled by you and by those companies, not by us."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "3. The App: photos and the camera"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose a profile photo, the App asks permission to open your photo library. The picture you choose stays on your device. The App does not read your other photos."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you choose to scan a barcode, the App asks permission to use the camera. It uses the camera only to read barcodes on food packages. It does not take, keep or send pictures or video."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "4. The App: purchases and RevenueCat"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "During the beta test, every feature is free and nothing is sold. No purchase information is collected."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When paid plans are available, they are sold through your app store's in-app purchase (Apple's App Store or Google Play). We use a service called RevenueCat to check whether a subscription is active. When you buy or restore a subscription:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "The app store",
       "b": true
      },
      {
       "t": " processes the payment. We never receive your payment card details."
      }
     ],
     [
      {
       "t": "RevenueCat is not started until you have given the consent described in section 1."
      }
     ],
     [
      {
       "t": "RevenueCat",
       "b": true
      },
      {
       "t": " receives a random identifier created for your installation of the App, the product you bought, the dates and status of the subscription, and basic technical information such as your device type, operating system, App version, and language and currency settings. We do not ask RevenueCat to collect an advertising identifier, and it does not receive your name, your email address, your location, your payment details, or any health information. We can see that subscription record."
      }
     ],
     [
      {
       "t": "Neither the app store's purchase system nor RevenueCat receives the health, fitness or profile information you enter in the App."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The identifier is not your name or your email address, and we do not link it to you."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A free trial, where one is offered, is provided by the app store. The app store and RevenueCat tell the App when the trial ends, and when a yearly plan is due to renew, so that the App can show you how many days are left and remind you beforehand. Those reminders are created on your phone; nothing is sent to us to make them."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Apple's privacy policy: https://www.apple.com/legal/privacy/"
      }
     ],
     [
      {
       "t": "Google's privacy policy: https://policies.google.com/privacy"
      }
     ],
     [
      {
       "t": "RevenueCat's privacy policy: https://www.revenuecat.com/privacy"
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5. The App: when information leaves your device"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Only when you choose to send it. The App can create:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "a "
      },
      {
       "t": "backup file",
       "b": true
      },
      {
       "t": " holding all of your Directive data,"
      }
     ],
     [
      {
       "t": "a "
      },
      {
       "t": "PDF report",
       "b": true
      },
      {
       "t": " of your history (in versions labeled for a doctor, a trainer or a nutritionist),"
      }
     ],
     [
      {
       "t": "a "
      },
      {
       "t": "spreadsheet (CSV) file",
       "b": true
      },
      {
       "t": " of your history,"
      }
     ],
     [
      {
       "t": "a "
      },
      {
       "t": "calendar file",
       "b": true
      },
      {
       "t": " of your training schedule."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Each opens your device's share sheet. You decide whether to send or save the file, and where. Once you share or save a file, it is governed by the service or the person you gave it to, not by this policy."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "About the backup file.",
      "b": true
     },
     {
      "t": " It contains everything you have entered or imported, including your health details. It is "
     },
     {
      "t": "encrypted with a password you choose",
      "b": true
     },
     {
      "t": " when you save it, using AES-256 encryption, and it cannot be read or restored without that password. We do not keep the password and cannot recover it: if you lose it, the backup cannot be opened. Choose a long password, and store the file somewhere only you can open."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "About the other files.",
      "b": true
     },
     {
      "t": " The PDF report, the spreadsheet and the calendar file are "
     },
     {
      "t": "not encrypted",
      "b": true
     },
     {
      "t": ": anyone who can open one can read it. Before it creates any of them, the App tells you so and asks you to confirm. Treat these files like any private document."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "About cycle information in reports.",
      "b": true
     },
     {
      "t": " Cycle information is left out of PDF reports unless you switch it on for that report."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5A. The App: barcode lookups"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Scanning a barcode is optional. The App never does it unless you start it."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When you scan a barcode, the App first looks for that product among the foods you have already saved on your phone. If it is there, nothing is sent anywhere."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If it is not there, the App sends the barcode number to Open Food Facts (openfoodfacts.org), a free food database run by a non-profit organization based in France, and asks for that product's nutrition facts. That request contains the barcode number. Like any internet request, it also shows Open Food Facts the internet (IP) address of your device and basic technical details of the request. It contains nothing else: not your name, not anything else you have entered in the App, and not what or how much you ate."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A barcode identifies a product, not a person. But a food you choose to look up can say something about your diet, so we treat barcode lookups as part of your health information. They are described in our Consumer Health Data Privacy Policy, and the App asks for your agreement the first time you scan. You can withdraw that agreement at any time in the App's Settings."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The result is shown to you to check and correct, and is saved only on your phone. We do not receive it, and we keep no record of what you scan. Open Food Facts handles the request under its own privacy policy, which you can read at openfoodfacts.org. Product data is made available by Open Food Facts under the Open Database License."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "5B. The App: video briefings"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App includes short video briefings that explain how its features work. Watching one is optional."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "A briefing is not stored in the App. When you choose to play one, the App streams it from our video host, Bunny (BunnyWay d.o.o.), and it is not saved on your phone. To deliver the video, the host receives the request for that video and, like any internet request, the internet (IP) address of your device and basic technical details of the request. Nothing else is sent: nothing you have entered in the App, and no account details (the App has no accounts)."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Which briefing you choose to watch can say something about your health interests, so we treat video viewing as possible health information. It is described in our Consumer Health Data Privacy Policy, and the App asks for your agreement before the first briefing plays. You can withdraw that agreement at any time in the App's Settings."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The video host acts only on our behalf, as our processor, to deliver the video. We do not sell this information, and neither we nor the host use it for advertising. We do not use it to identify you or to build a record of what you watch."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "6. The App: your device's own backups"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App's data is included in your device's own backups (for example, iCloud Backup on an iPhone, or a backup to your computer) if you have those turned on. This is what lets your data return when you restore or replace your device. Those backups are made, stored and protected by the company that makes your device and by you, under your own account with them. We have no access to them."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you would rather your Directive data were not included in your device's cloud backup, you can switch Directive off in your device's backup settings, in the list of apps included in the backup."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "7. The App: beta testing"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If you take part in the beta, you install the App through your app store's beta testing service (Apple's TestFlight on iPhone). That service collects information about how the beta runs, such as crash reports and how often it is used, and shares it with us so that we can fix problems. If you send feedback or a screenshot through it, we receive it together with the email address you used to join. The service handles this under its own privacy policy. It does not include your health information unless you put it in a screenshot or a message you send us."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "8. The Website"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Charter applications.",
      "b": true
     },
     {
      "t": " If you apply for Charter Access on the Website, we collect your email address and the answers you choose or write. We use them only to manage the Charter intake and to contact you about Directive. They are stored in a private database that only we can access. The application is also sent to us by email."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Support messages.",
      "b": true
     },
     {
      "t": " If you use the support form or email us, we receive your email address and your message, and we use them to reply."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Service providers.",
      "b": true
     },
     {
      "t": " To run the Website we use Vercel to host it, Supabase to store applications, and Resend to deliver the form emails to us. They process the information above on our behalf and may not use it for their own purposes. Like any website host, Vercel records standard technical information about each visit, such as your IP address, browser type and the time of the request, for security and to keep the site running."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Cookies and tracking.",
      "b": true
     },
     {
      "t": " The Website does not use advertising cookies or analytics, and it does not track you across other sites."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "How long we keep it.",
      "b": true
     },
     {
      "t": " We keep Charter applications until the Charter program ends and for one year after that, or until you ask us to delete yours, whichever comes first. We keep support messages for two years after your request is resolved, so that we have a record of what was asked and answered, unless a longer period is required by law. You can ask us to delete your information at any time, as described in section 12."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "9. What we never do"
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "We never sell your personal information."
      }
     ],
     [
      {
       "t": "We never share it for advertising, including cross-context behavioral advertising."
      }
     ],
     [
      {
       "t": "We never give health information to data brokers."
      }
     ],
     [
      {
       "t": "We never use health information, including anything read from your device's health service, for advertising, marketing or any purpose other than providing the App's features to you."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "10. Security"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We use reasonable technical and organizational safeguards to protect your information. The information in the App is stored only in the App's private storage on your device, which other apps cannot read, and is protected by the device's built-in encryption when the device is locked with a passcode, Face ID, fingerprint or your device's equivalent. The App does not send your health information to us. It connects to the internet for only three things, purchases, the barcode lookups you start and the video briefings you choose to play, and all three use encrypted HTTPS. The backup file the App can create is encrypted with AES-256 and a password you choose (section 5). Because this protection depends on your device being locked, keep it protected with a passcode."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Website information is sent over an encrypted connection (HTTPS) and stored with providers that restrict access. No system is completely secure, and we cannot guarantee absolute security. Health information in the App is held only on your device, not by us. If we learn of a security breach affecting personal information we do hold, such as Charter applications or support messages, we will notify you and any authorities as required by applicable law, without unreasonable delay."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "11. Keeping and deleting your information"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "In the App.",
      "b": true
     },
     {
      "t": " Your information stays on your device until you delete it. \"Delete all my data\" in the App's Settings erases everything the App stored on the device, and so does deleting the App. Copies you made yourself (a backup file, a report, a spreadsheet) and your device's own backup are yours to delete. Because we hold no copy of the information in the App, we cannot recover it for you, and there is nothing of it for us to delete on our side."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Subscription records.",
      "b": true
     },
     {
      "t": " RevenueCat and the app store keep records of purchases. To ask about or delete a RevenueCat record, email us at privacy@directivefitness.com. We will tell you how to find the identifier for your installation so that we can locate the record."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "On the Website.",
      "b": true
     },
     {
      "t": " To see, correct or delete your Charter application or a support message, email privacy@directivefitness.com. We will acknowledge your request within 10 business days and respond within 30 days."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "12. Your choices and rights"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Depending on where you live, you may have the right to know what personal information a business holds about you, to get a copy of it, to correct it, to delete it, and not to be discriminated against for using those rights."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "For information in the App, you can do all of these yourself: view and edit it in the App, export it (the backup file or the spreadsheet), or delete it with \"Delete all my data\" in the App's Settings or by deleting the App."
      }
     ],
     [
      {
       "t": "To withdraw your consent",
       "b": true
      },
      {
       "t": " to the App handling your health information, use \"Withdraw health data consent\" in the App's Settings. The App asks whether you also want to delete your data, and you can do both in one step. It then stops and shows the consent screen until you consent again. If you choose to keep your data, it stays on your device until you delete it with \"Delete all my data\"."
      }
     ],
     [
      {
       "t": "For Website information or a subscription record, email privacy@directivefitness.com. We will acknowledge your request within 10 business days and respond within 30 days. We may need to confirm that the request is from you."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If we decline a request, you may ask us to reconsider by replying to our response. You may also contact the attorney general of your state."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We do not sell or share personal information as those terms are defined in California law, and we do not use sensitive personal information for any purpose other than providing the Service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "13. Age and children's privacy"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The App and the Website are intended for use by adults aged 18 and over. The App requests a standardized age-bracket signal from your device's operating system or app store to confirm your age range, asks for a date of birth as a secondary measure, and refuses access to anyone younger than 18. We treat the received age signal as the primary indicator of age for compliance with California privacy laws. The signal is an age range, not your exact age or date of birth. We use it only for this check: we do not store it, and we do not share it with anyone. If your device does not provide a signal, or you choose not to share it, the App relies on the date of birth you enter."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We do not knowingly collect personal information from anyone under 18, including children under 13. If we learn that a child under 13, or anyone under 18, has sent us personal information through the Website, we will delete it promptly and will not retain it. Information entered in the App is stored only on the device and is not held by us; it can be erased with \"Delete all my data\" in the App's Settings, or by deleting the App."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Parents or guardians with questions, or who wish to review or delete their child's information, may contact us at Directive LLC, 952 Winchester Rd, Unit #308, Lexington, KY 40505, or by email at privacy@directivefitness.com."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "14. Not medical advice"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Directive is an informational tool designed to assist with personal fitness, nutrition planning, and macro-tracking. It does not provide medical advice, diagnosis, or treatment. Our Terms of Service explain this in full."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "15. Where information is processed"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We are based in the United States, and the Website's providers process information in the United States. The App is offered in the United States. Barcode lookups are answered by Open Food Facts, a non-profit organization based in France, whose site is hosted on servers in France. Video briefings are delivered by Bunny (BunnyWay d.o.o.), a company based in Slovenia, from the server nearest to you."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "16. Features planned for later"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We plan to add, in later versions:"
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Direct sign-in to Google Health",
       "b": true
      },
      {
       "t": ", so that Fitbit and Google Health data can be read without going through your device's health service. This would involve signing in with your Google account, and Google supplying the data you approve."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This does not exist today. Before it is switched on, we will update this policy and ask for your permission in the App."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "17. Changes to this policy"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "When we change this policy we will update the date at the top. If a change affects how health information is handled, or is otherwise significant, we will tell you in the App or on the Website before it takes effect. If the Consumer Health Data Privacy Policy changes in a material way, the App asks for your consent again before the change applies to you."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "18. Contact"
   },
   {
    "k": "lines",
    "lines": [
     [
      {
       "t": "Directive LLC"
      }
     ],
     [
      {
       "t": "952 Winchester Rd, Unit #308, Lexington, KY 40505"
      }
     ],
     [
      {
       "t": "Privacy questions and requests: privacy@directivefitness.com"
      }
     ],
     [
      {
       "t": "Support: support@directivefitness.com, or the support form at directivefitness.com/support"
      }
     ]
    ]
   }
  ]
 },
 "health": {
  "title": "Consumer Health Data Privacy Policy",
  "updated": "October 13, 2026",
  "blocks": [
   {
    "k": "p",
    "s": [
     {
      "t": "These changes take effect on November 16, 2026.",
      "b": true
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This policy supplements our Privacy Policy. It is for residents of Washington State, Nevada, California and other places with consumer health data laws, and it describes how Directive handles consumer health data."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Notice at Collection"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The app processes consumer health data to provide fitness and nutrition services. We obtain your express, affirmative consent before any such processing begins. This policy serves as our Notice at Collection, detailing that we process health-related sensitive personal information solely for the purpose of providing the app's features. We do not sell this data. We do not share it, with two exceptions that happen only with your separate consent: if you scan the barcode on a packaged food, the app sends that barcode number to the Open Food Facts database to look the product up; and if you play a video briefing, the app asks our video host, Bunny, for that video. Both are described below. Your health data stays on your phone and is not sent to our servers. It is kept until you delete it in the app or delete the app."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "The health data we collect, and where it comes from"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We collect the following categories of consumer health data: body weight and target weight, body measurements (waist, neck, hip) and a body-fat estimate calculated from them, height, date of birth and sex, the food and drink you log (calories, protein, carbohydrate, fat, alcohol and fluids), including packaged foods you look up by scanning a barcode (the product's barcode number, name and nutrition facts), workouts (type, duration and intensity), steps, resting heart rate and sleep data, and, only if you choose to enter them, menstrual cycle dates, cycle length and period length, menopause status, and GLP-1 or other appetite-modulating medication use. If you choose to watch the app's video briefings, which briefing you play is also treated as consumer health data, because it may suggest a health interest."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "This data is sourced directly from you (what you type into the app) and, if you choose to connect it, from your device's health service (Apple Health on iPhone, Health Connect on Android), from which the app reads only body weight, step count, sleep, resting heart rate and workouts; and, if you choose to scan a barcode, from the Open Food Facts database, which supplies the product's name and nutrition facts. The app never reads body fat, lean body mass or body mass index from your device's health service."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Local processing only"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "All of this information is collected and stored only on your own phone. It is not transmitted to Directive, and Directive has no access to it. We do not store or maintain consumer health data from the app on any external systems or cloud infrastructure under our control. The only things that leave your phone, other than at your direction in a file or a backup, are described under \"Sharing\" below: the barcode number of a product you choose to scan, and the request for a video briefing you choose to play."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Your consent"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Before you can enter any health information, the app shows a separate consent screen. It lists the information above and what it is used for, and nothing is entered, imported or started until you tap \"I CONSENT\". This consent is separate from any permission your phone itself asks for. The app records the date of your consent and the version of this policy. If you do not consent, the app cannot be used."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Scanning a barcode has its own, separate consent. The first time you choose to scan, the app explains that the barcode number will be sent to Open Food Facts and asks you to agree. If you do not agree, nothing is sent and you can still enter the food yourself."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Playing a video briefing has its own, separate consent too. Before the first briefing plays, the app explains that videos stream from our video host, Bunny, which receives your device's internet address and which video you are watching, and asks you to agree. If you do not agree, no video is requested."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can change your mind about either at any time in the app's Settings."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "If we make a material change to this policy, we will notify you in the app and ask for your consent again before the change applies to you. The app shows the consent screen again whenever the version of this policy changes."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You can withdraw your consent at any time with \"Withdraw health data consent\" in the app's Settings. The app asks whether you also want to delete your data, and you can do both in one step. The app then stops until you consent again. If you choose to keep your data, it stays on your phone until you delete it with \"Delete all my data\" in the app's Settings."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "How it is used"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We process the Consumer Health Data categories listed above for the following purposes: to provide and maintain the app's functionality on your device; to calculate and display your personal fitness and nutrition metrics, such as weight trends and daily calorie and macronutrient targets; to produce your weekly review; to import data from your device's health service (Apple Health on iPhone, Health Connect on Android) at your direction; to look up the nutrition facts of a packaged food when you scan its barcode; to play the video briefings you choose to watch; and to create the backup, report, and spreadsheet files you request. We do not use Consumer Health Data to improve our products, for advertising, or for any other purpose."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Data retention criteria"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We retain Consumer Health Data only for as long as the App remains installed on your device, or until you erase it with \"Delete all my data\" in the App's Settings. Because data is stored locally on your phone, deleting the App deletes all Consumer Health Data stored within it. We do not maintain copies of your health data on our own servers. Copies in your phone's own cloud or computer backup, and any backup file, report or spreadsheet you saved or sent, are under your control and are not deleted by deleting the App."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Sharing, and categories of third parties and affiliates"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We do not sell Consumer Health Data, and we will not do so. We do not share it with any affiliate."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "We share two kinds of information, each only when you choose it and only with your separate consent."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "Barcode lookups.",
       "b": true
      },
      {
       "t": " Category of third party: a public food-product database (Open Food Facts, a non-profit organization based in France). What is shared: the barcode number of a packaged food you scan. Purpose: to return that product's name and nutrition facts to your phone."
      }
     ],
     [
      {
       "t": "Video briefings.",
       "b": true
      },
      {
       "t": " Category of recipient: a video hosting service that acts as our processor (Bunny, BunnyWay d.o.o., a company based in Slovenia). What is shared: which video you ask to play. Purpose: to deliver that video to your phone. The host acts only on our behalf and may not use the information for any other purpose."
      }
     ]
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Each request also shows the recipient the internet (IP) address of your device, as any internet request does. Nothing else is sent. A food you look up, or a briefing you watch, may reveal something about your diet or your health interests, which is why we treat both as Consumer Health Data and ask for your separate consent first."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Health data otherwise leaves your phone only at your direction: in a file the app creates for you, or through your phone's own device backup if you have it turned on. The backup file the app creates is encrypted with a password you choose. The report, the spreadsheet and the calendar file are not encrypted, and the app warns you and asks you to confirm before it creates any of them."
     }
    ]
   },
   {
    "k": "p",
    "s": [
     {
      "t": "Our subscription provider, RevenueCat, and the app store's purchase system (Apple's App Store or Google Play) do not receive Consumer Health Data. The companies that run our website do not receive Consumer Health Data from the app."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "The website"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "The website at directivefitness.com does not ask for health data. If you choose to include health information in a Charter application or a support message, we use it only to respond to you, and you can ask us to delete it."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Your rights"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "You have the right to confirm whether we collect, share, or sell your consumer health data and to access such data, including a list of all third parties and affiliates with whom we have shared or sold the data and an email address or other online mechanism to contact them. You also have the right to withdraw consent, to have your data deleted, to correct any inaccurate health data, and to limit our use and disclosure of your sensitive personal information. We have not sold your consumer health data. The only recipients are the two named under \"Sharing\" above, and only if you allowed barcode lookups or video briefings: Open Food Facts (openfoodfacts.org) and Bunny (bunny.net). Each can be contacted through the address published on its website."
     }
    ]
   },
   {
    "k": "ul",
    "items": [
     [
      {
       "t": "In the app, you control your data. You can view and edit it within the app, switch cycle tracking off, withdraw your consent in the app's Settings, and withdraw the health service's permission in your phone's settings. To delete the data stored in the app, use \"Delete all my data\" in the app's Settings, or delete the app. Three things are not removed by either, and are under your control: (1) your phone's own cloud or computer backup, which may include the app's data until that backup is replaced or deleted; (2) any backup file, report or spreadsheet you created and saved or sent; and (3) data held in your device's health service (Apple Health on iPhone, Health Connect on Android). Directive only reads from that service and never writes to it, so nothing of ours is stored there. We do not store your health data on our servers and there are no accounts, so there is nothing for us to delete on our side."
      }
     ],
     [
      {
       "t": "For anything you sent us through the website, email privacy@directivefitness.com. We will acknowledge your request within 10 business days and respond within 30 days. If we decline your request, you may appeal by replying to our response, and we will answer within 45 days. If your appeal is declined, you may contact your state's attorney general. Washington residents: www.atg.wa.gov/file-complaint."
      }
     ]
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "California Confidentiality of Medical Information Act (CMIA)"
   },
   {
    "k": "p",
    "s": [
     {
      "t": "To the extent the California Confidentiality of Medical Information Act (Cal. Civ. Code Section 56 et seq.) applies to the app, we comply with it. We do not disclose your medical information, including reproductive health information such as menstrual cycle details, to any third party: it is stored only on your device and we have no access to it. The barcode lookups and video streams described under \"Sharing\" above happen only with your separate consent and contain none of the information you have entered. If that ever changed, we would first obtain your authorization as Section 56.11 requires, unless the disclosure is otherwise required by law. The app contains no advertising or tracking technology, and it does not send your information to any artificial intelligence service. It contacts no outside service other than those named in this policy. Cycle information is left out of the reports you create unless you choose to include it."
     }
    ]
   },
   {
    "k": "h",
    "level": 2,
    "text": "Contact"
   },
   {
    "k": "lines",
    "lines": [
     [
      {
       "t": "Directive LLC"
      }
     ],
     [
      {
       "t": "952 Winchester Rd, Unit #308, Lexington, KY 40505"
      }
     ],
     [
      {
       "t": "privacy@directivefitness.com"
      }
     ]
    ]
   }
  ]
 }
};
