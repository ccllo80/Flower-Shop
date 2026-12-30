"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "ar";

const messages = {
  en: {
    home: "Home", shop: "Shop", about: "About", login: "Login", logout: "Sign out", profile: "Profile", profileEyebrow: "YOUR FLOWER IDENTITY", profileTitle: "Your profile", displayName: "Display name", username: "Username", admin: "Admin", connecting: "Connecting…",
    tagline: "A community for every interest, and a place for everyone.",
    eyebrow: "One community, countless interests",
    heroDescription: "Flower is a diverse community that brings people and interests together. From conversations and games to entertainment, events, and shared experiences, there is always something new to discover.",
    explore: "Explore the collection", discover: "Discover Flower",
    experience: "The Flower community", elegance: "Different interests. One community.",
    experienceDescription: "A welcoming space to meet new people, explore what you enjoy, join activities, and create memorable moments together.",
    discord: "Discord Server", created: "Created by: Elireth", rights: "All rights reserved.",
    shopEyebrow: "The collection", shopTitle: "Find your distinction.",
    shopDescription: "Explore the collections curated for the Flower community.",
    emptyTitle: "The collection is being curated.",
    emptyDescription: "Our ranks will appear here soon. Check back for the full Flower collection.",
    aboutEyebrow: "Our identity", aboutTitle: "A community with room for everyone.",
    aboutDescription: "Flower is a diverse community that brings people together around all kinds of interests. Whether you enjoy conversations, games, entertainment, events, or discovering something new, Flower gives you a place to connect, participate, and feel part of something shared.",
    aboutNote: "Flower grows through its members, their interests, and the experiences they create together.",
    loginEyebrow: "Your Flower identity", loginTitle: "Welcome to Flower.",
    loginDescription: "Sign in with Discord to enter the store and explore the collection.",
    continueDiscord: "Continue with Discord",
    loginNote: "Discord sign-in will be connected when the OAuth credentials are configured.",
    backHome: "Back to home", categoryTitle: "A collection in the making",
    categoryDescription: "This category is being prepared. Its ranks and details will appear here soon.",
    notFoundTitle: "This page could not be found.", notFoundDescription: "The page may have moved, or the address may be incorrect.", goShop: "Explore the shop",
    safety: "Safety", security: "Security", terms: "Terms", privacy: "Privacy",
    safetyEyebrow: "FLOWER · TRUST & SAFETY", safetyTitle: "Stay safe around Flower.", safetyIntro: "Use these checks whenever someone claims to represent Flower, offers a rank, asks for payment, or sends you a link.",
    staffNeverAsk: "What Flower staff will never ask for", credentialsNever: "Your Discord password, email password, one-time code, backup code, authenticator code, session token, or QR login code.", remoteAccessNever: "Remote access to your phone, computer, browser, or account.", unsafeActionNever: "That you disable account security, install an unknown file, or run commands sent in a direct message.", paymentNever: "Payment or account details through an unsolicited direct message.",
    verifyBeforeTrust: "Verify before you trust", verifyDomain: "Open Flower using a saved bookmark or type the official domain yourself. Do not rely on links sent by strangers.", verifyServer: "Join through the official invite linked from this website. Check the server identity and staff roles inside the server; a matching display name or avatar is not proof.", verifyTicket: "Keep purchase discussions inside a support ticket opened from the official server. Confirm the exact item, amount, currency, and payment instructions in that ticket before taking action.", verifyPassword: "Flower's website does not need your Discord password, token, or two-factor authentication code.", verifyQr: "Never scan a QR code or authorize an app just because someone says it is needed to verify your rank or receive a reward.",
    suspectedScam: "If you suspect a scam", scamStop: "Stop replying and do not open more links or files from the sender.", scamNoShare: "Do not send money, credentials, codes, tokens, or screenshots containing private information.", scamReport: "Report the account and message using Discord's reporting tools, and alert Flower staff through the official server—not through the suspicious account.", scamEvidence: "Keep relevant message links and timestamps. Redact passwords, tokens, codes, addresses, and payment details before sharing evidence.", scamSecure: "If you shared credentials or authorized an unfamiliar app, secure your Discord and email accounts using Discord's official security guidance immediately.",
    officialEntry: "Official entry point", officialEntryText: "Use this invite to reach the Flower Discord server. Do not trust lookalike servers or unsolicited accounts claiming to be staff.", openOfficialDiscord: "Open official Flower Discord", safetyDisclaimer: "This page provides practical safety guidance. It does not replace Discord's own security controls, and it cannot guarantee that every third-party message, transaction, or interaction is safe.",
    securityEyebrow: "FLOWER · SECURITY", securityTitle: "Report a security concern.", securityIntro: "If you believe you have found a security weakness in a Flower website or service, please report it privately so the team can investigate and reduce risk to members.",
    howToReport: "How to report", reportStep1: "Contact the team through the official Flower Discord invite linked below. Ask for the designated private security-report channel or ticket.", reportStep2: "Include the affected page or feature, a concise description, the potential impact, and the steps needed for the team to reproduce the issue safely.", reportStep3: "Share only the minimum evidence needed. Remove passwords, session cookies, access tokens, authentication codes, personal details, and other members' data.", reportStep4: "Allow the team reasonable time to investigate and address the report before sharing technical details publicly.",
    testingBoundaries: "Testing boundaries", testOwnSystems: "Only test systems and accounts that you own or have explicit permission to assess.", testNoData: "Do not access, change, download, or disclose another person's information or account.", testNoDisruption: "Do not disrupt availability, send bulk traffic, perform denial-of-service testing, or attempt persistence or privilege escalation against live services.", testNoSocial: "Do not use phishing, impersonation, social engineering, or deception against members or staff.", testStop: "Stop testing and report the issue if you encounter information that does not belong to you.",
    officialChannel: "Official Flower channel", officialChannelText: "Use the official invite below, then verify the server identity before sharing a report. A display name or avatar alone is not proof that an account represents Flower.", securityDisclaimer: "This policy describes Flower's preferred reporting process. It is not a contract, a promise of legal immunity, or authorization to test any system. Obtain written permission before conducting security testing.",
    privacyEyebrow: "FLOWER · PRIVACY", privacyTitle: "Privacy notice", privacyIntro: "Flower uses Discord sign-in to authenticate visitors to protected shop and administration areas. The website should only process information needed to provide sign-in, protect the service, and handle a support request or order.",
    privacyInformation: "Information involved", privacyInformationText: "When you sign in, Discord provides account identity information needed to establish your session. The website also uses session cookies and preference cookies for theme and language. Hosting and security providers may process technical request data such as IP address, browser details, and timestamps as part of delivering and protecting the service.",
    privacyUse: "How information is used", privacyUseText: "Information is used to authenticate access, enforce administrator permissions, remember display preferences, protect the website, and respond to support or order enquiries. Do not send passwords, Discord tokens, authentication codes, or unnecessary sensitive information to Flower staff.",
    privacyProviders: "Third-party providers", privacyProvidersText: "Discord, Supabase, and the website hosting provider may process data as part of their services. Their own privacy notices and terms also apply. Flower does not control the data practices of these providers.",
    privacyChoices: "Your choices and questions", privacyChoicesText: "You can stop using the website and revoke connected application access through Discord's account settings. For a privacy request, contact the operator through the official Flower Discord server. Do not post private documents or identity information in public channels.",
    privacyLegalNote: "Before public launch, the operator must complete this notice with the legal data-controller identity and contact, applicable jurisdiction, lawful basis, specific data categories, retention periods, user-rights process, and any cross-border transfer details. This page is not a substitute for a jurisdiction-specific legal review.",
    termsEyebrow: "FLOWER · TERMS", termsTitle: "Terms of use", termsIntro: "By using Flower's website or community, you agree to follow these basic rules and the applicable platform rules. Do not use Flower to deceive, threaten, harass, impersonate staff, distribute malware, or interfere with other users' accounts.",
    ordersPayments: "Orders and payments", ordersPaymentsText: "A product, price, currency, availability, and fulfilment details must be confirmed in a support ticket opened through the official Flower Discord server before payment. Do not send payment based on unsolicited direct messages. Keep the ticket and transaction receipt. Any applicable cancellation or refund terms must be disclosed and agreed before payment; contact official support if they are not clear.",
    accountSafety: "Account and community safety", accountSafetyText: "You are responsible for securing your Discord and email accounts. Flower staff will never ask for passwords, session tokens, one-time codes, backup codes, or QR login codes. Impersonation, phishing, fraudulent payment requests, and attempts to obtain another user's credentials are prohibited.",
    thirdPartyServices: "Third-party services", thirdPartyServicesText: "Sign-in and community features may rely on Discord and infrastructure providers. Their services are governed by their own terms and privacy policies. Flower does not control third-party services or messages sent outside its official channels.",
    changesContact: "Changes and contact", changesContactText: "These terms may be updated when the service changes. The version published on this page is the current website version. For questions, use the official Flower Discord server linked from the website.",
    termsLegalNote: "Important: this is a baseline operational policy, not a legal opinion. Before accepting public orders, the operator should add the legally responsible business/person name, applicable jurisdiction, contact details, exact refund/cancellation rules, and any mandatory consumer disclosures after local legal review.",
    backToShop: "Back to shop", rankDetails: "Rank details", perksPermissions: "Perks & permissions", closeDetails: "Close", showDetails: "Details", requestDiscord: "Request through Discord", ticketNotConfigured: "The Discord ticket destination will be added later.",
  },
  ar: {
    home: "الرئيسية", shop: "المتجر", about: "عن Flower", login: "تسجيل الدخول", logout: "تسجيل الخروج", profile: "الملف الشخصي", profileEyebrow: "هويتك في FLOWER", profileTitle: "ملفك الشخصي", displayName: "الاسم الظاهر", username: "اسم المستخدم", admin: "الإدارة", connecting: "جارٍ الاتصال...",
    tagline: "مجتمع يجمع الاهتمامات، ويتّسع للجميع.",
    eyebrow: "مجتمع واحد، واهتمامات لا تُحصى",
    heroDescription: "Flower مجتمع متنوع يجمع الأشخاص واهتماماتهم في مكان واحد؛ من النقاشات والألعاب إلى الترفيه والفعاليات والتجارب المشتركة. هنا ستجد دائماً ما يستحق اكتشافه، وأشخاصاً تشاركهم اهتماماتك.",
    explore: "استكشف المجموعة", discover: "اكتشف Flower",
    experience: "مجتمع Flower", elegance: "اهتمامات مختلفة، ومجتمع واحد.",
    experienceDescription: "مساحة للتعارف واكتشاف اهتمامات جديدة والمشاركة في الأنشطة وصناعة ذكريات وتجارب جميلة مع الآخرين.",
    discord: "سيرفر Discord", created: "تم الإنشاء بواسطة: Elireth", rights: "جميع الحقوق محفوظة.",
    shopEyebrow: "المجموعة", shopTitle: "اختر ما يميّزك.",
    shopDescription: "استكشف المجموعات المختارة لمجتمع Flower.",
    emptyTitle: "نعمل على تجهيز المجموعة.",
    emptyDescription: "ستظهر رتبنا هنا قريباً. عُد لاحقاً لاكتشاف مجموعة Flower كاملة.",
    aboutEyebrow: "هويتنا", aboutTitle: "مجتمع يتّسع للجميع.",
    aboutDescription: "Flower مجتمع متنوع يجمع الأشخاص حول مختلف الاهتمامات. سواء كنت تحب النقاشات أو الألعاب أو الترفيه أو الفعاليات أو اكتشاف أشياء جديدة، ستجد هنا مساحة للتواصل والمشاركة والشعور بأنك جزء من مجتمع واحد.",
    aboutNote: "ينمو Flower بأعضائه واهتماماتهم والتجارب التي يصنعونها معاً.",
    loginEyebrow: "هويتك في Flower", loginTitle: "أهلاً بك في Flower.",
    loginDescription: "سجّل الدخول عبر Discord للدخول إلى المتجر واستكشاف المجموعة.",
    continueDiscord: "المتابعة عبر Discord",
    loginNote: "سيتم ربط تسجيل الدخول عبر Discord بعد إعداد بيانات OAuth.",
    backHome: "العودة للرئيسية", categoryTitle: "مجموعة قيد الإعداد",
    categoryDescription: "نعمل على تجهيز هذا التصنيف. ستظهر الرتب وتفاصيلها هنا قريباً.",
    notFoundTitle: "لم نتمكن من العثور على الصفحة.", notFoundDescription: "ربما تغيّر مكان الصفحة أو أن العنوان غير صحيح.", goShop: "استكشف المتجر",
    safety: "الأمان", security: "الأمان التقني", terms: "الشروط", privacy: "الخصوصية",
    safetyEyebrow: "FLOWER · الثقة والأمان", safetyTitle: "حافظ على أمانك في Flower.", safetyIntro: "تحقّق من هذه النقاط كلما ادّعى شخص أنه يمثّل Flower، أو عرض رتبة، أو طلب دفعة مالية، أو أرسل إليك رابطاً.",
    staffNeverAsk: "معلومات لن يطلبها فريق Flower منك مطلقاً", credentialsNever: "كلمة مرور Discord أو البريد الإلكتروني، أو رموز التحقق لمرة واحدة، أو الرموز الاحتياطية، أو رموز المصادقة، أو رموز الجلسات، أو رموز تسجيل الدخول عبر QR.", remoteAccessNever: "السماح بالتحكم عن بُعد بهاتفك أو حاسوبك أو متصفحك أو حسابك.", unsafeActionNever: "تعطيل حماية حسابك، أو تثبيت ملف مجهول، أو تنفيذ أوامر تصلك عبر رسالة خاصة.", paymentNever: "إرسال الأموال أو بيانات الحساب استجابةً لرسالة خاصة غير مطلوبة.",
    verifyBeforeTrust: "تحقّق قبل أن تثق", verifyDomain: "افتح Flower من إشارة مرجعية محفوظة أو اكتب النطاق الرسمي بنفسك. لا تعتمد على روابط يرسلها أشخاص مجهولون.", verifyServer: "انضم عبر رابط الدعوة الرسمي الموجود في هذا الموقع. تحقّق من هوية السيرفر ورتب الإدارة داخله؛ فتطابق الاسم أو الصورة لا يثبت الهوية.", verifyTicket: "اجعل مناقشات الشراء داخل تذكرة دعم تفتحها من السيرفر الرسمي. تأكد من المنتج والمبلغ والعملة وتعليمات الدفع داخل التذكرة قبل اتخاذ أي إجراء.", verifyPassword: "موقع Flower لا يحتاج إلى كلمة مرور Discord أو رمز الحساب أو رمز المصادقة الثنائية.", verifyQr: "لا تمسح رمز QR ولا تمنح تطبيقاً صلاحيات لمجرد أن شخصاً أخبرك أن ذلك ضروري للتحقق من رتبتك أو استلام مكافأة.",
    suspectedScam: "إذا اشتبهت بوجود احتيال", scamStop: "أوقف التواصل ولا تفتح مزيداً من الروابط أو الملفات التي أرسلها الطرف المشبوه.", scamNoShare: "لا ترسل أموالاً أو بيانات دخول أو رموزاً أو لقطات شاشة تحتوي على معلومات خاصة.", scamReport: "أبلغ عن الحساب والرسالة باستخدام أدوات الإبلاغ في Discord، وأخبر فريق Flower عبر السيرفر الرسمي، لا عبر الحساب المشبوه.", scamEvidence: "احتفظ بروابط الرسائل وتوقيتها. احجب كلمات المرور والرموز والعناوين وبيانات الدفع قبل مشاركة الأدلة.", scamSecure: "إذا شاركت بيانات الدخول أو منحت تطبيقاً غير معروف صلاحية الوصول، فأمّن حسابي Discord والبريد الإلكتروني فوراً باتباع إرشادات Discord الرسمية.",
    officialEntry: "المدخل الرسمي", officialEntryText: "استخدم رابط الدعوة هذا للوصول إلى سيرفر Flower. لا تثق بالسيرفرات المشابهة أو الحسابات التي تدّعي أنها من الإدارة عبر رسائل غير مطلوبة.", openOfficialDiscord: "فتح سيرفر Flower الرسمي", safetyDisclaimer: "تقدم هذه الصفحة إرشادات عملية للأمان، لكنها لا تحل محل أدوات الحماية الخاصة بـ Discord، ولا تضمن سلامة جميع الرسائل أو المعاملات أو التفاعلات مع الأطراف الخارجية.",
    securityEyebrow: "FLOWER · الأمان التقني", securityTitle: "الإبلاغ عن مشكلة أمنية.", securityIntro: "إذا كنت تعتقد أنك اكتشفت نقطة ضعف أمنية في موقع Flower أو إحدى خدماته، فأبلغنا عنها بشكل خاص حتى يتمكن الفريق من التحقيق وتقليل المخاطر على الأعضاء.",
    howToReport: "كيفية الإبلاغ", reportStep1: "تواصل مع الفريق عبر رابط دعوة Flower الرسمي أدناه، واطلب قناة خاصة أو تذكرة مخصصة للإبلاغ عن المشكلات الأمنية.", reportStep2: "اذكر الصفحة أو الميزة المتأثرة، ووصفاً موجزاً للمشكلة وتأثيرها المحتمل والخطوات اللازمة لإعادة إنتاجها بأمان.", reportStep3: "شارك الحد الأدنى الضروري من الأدلة. احذف كلمات المرور وملفات تعريف الجلسات ورموز الوصول ورموز المصادقة والبيانات الشخصية ومعلومات الأعضاء الآخرين.", reportStep4: "امنح الفريق وقتاً معقولاً للتحقيق ومعالجة المشكلة قبل نشر التفاصيل التقنية للعامة.",
    testingBoundaries: "حدود الاختبار", testOwnSystems: "اختبر الأنظمة والحسابات التي تملكها فقط أو التي لديك إذن صريح بتقييمها.", testNoData: "لا تصل إلى معلومات أو حسابات الآخرين، ولا تعدّلها أو تنزّلها أو تكشفها.", testNoDisruption: "لا تتسبب في تعطيل الخدمة، ولا ترسل حركة مرور كثيفة، ولا تختبر حجب الخدمة، ولا تحاول تثبيت وصول دائم أو رفع الصلاحيات في الخدمات الحية.", testNoSocial: "لا تستخدم التصيّد أو انتحال الشخصية أو الهندسة الاجتماعية أو الخداع ضد الأعضاء أو فريق الإدارة.", testStop: "أوقف الاختبار وأبلغ عن المشكلة إذا صادفت معلومات لا تخصك.",
    officialChannel: "قناة Flower الرسمية", officialChannelText: "استخدم رابط الدعوة الرسمي أدناه، ثم تحقّق من هوية السيرفر قبل إرسال البلاغ. الاسم أو الصورة وحدهما لا يثبتان أن الحساب يمثل Flower.", securityDisclaimer: "توضح هذه السياسة آلية الإبلاغ المفضلة لدى Flower. وهي ليست عقداً أو وعداً بالحصانة القانونية أو تصريحاً باختبار أي نظام. احصل على إذن مكتوب قبل إجراء اختبارات أمنية.",
    privacyEyebrow: "FLOWER · الخصوصية", privacyTitle: "إشعار الخصوصية", privacyIntro: "يستخدم Flower تسجيل الدخول عبر Discord للتحقق من هوية الزوار عند دخول المناطق المحمية في المتجر ولوحة الإدارة. ينبغي للموقع معالجة المعلومات اللازمة فقط لتوفير تسجيل الدخول وحماية الخدمة والتعامل مع طلبات الدعم أو الشراء.",
    privacyInformation: "المعلومات التي تتم معالجتها", privacyInformationText: "عند تسجيل الدخول، يزوّد Discord الموقع بمعلومات هوية الحساب اللازمة لإنشاء جلسة الدخول. ويستخدم الموقع أيضاً ملفات تعريف ارتباط للجلسات وتفضيلات المظهر واللغة. وقد يعالج مزودو الاستضافة والحماية بيانات تقنية مثل عنوان IP ومعلومات المتصفح والتوقيتات لتقديم الخدمة وحمايتها.",
    privacyUse: "كيفية استخدام المعلومات", privacyUseText: "تُستخدم المعلومات للتحقق من صلاحية الدخول وتطبيق صلاحيات الإدارة وحفظ تفضيلات العرض وحماية الموقع والرد على استفسارات الدعم والطلبات. لا ترسل كلمات المرور أو رموز Discord أو رموز المصادقة أو معلومات حساسة غير ضرورية إلى فريق Flower.",
    privacyProviders: "مزودو الخدمات الخارجيون", privacyProvidersText: "قد يعالج Discord وSupabase ومزود استضافة الموقع البيانات ضمن نطاق خدماتهم. وتسري أيضاً إشعارات الخصوصية وشروط الاستخدام الخاصة بهم. لا يتحكم Flower بممارسات معالجة البيانات لدى هذه الجهات.",
    privacyChoices: "خياراتك والاستفسارات", privacyChoicesText: "يمكنك التوقف عن استخدام الموقع وإلغاء صلاحية التطبيقات المرتبطة من إعدادات حساب Discord. لطلبات الخصوصية، تواصل مع المسؤول عبر سيرفر Flower الرسمي. لا تنشر المستندات الخاصة أو معلومات الهوية في القنوات العامة.",
    privacyLegalNote: "قبل الإطلاق العام، يجب استكمال هذا الإشعار ببيانات هوية المسؤول القانوني عن البيانات ووسائل التواصل معه والاختصاص القضائي والأساس القانوني وفئات البيانات المحددة ومدد الاحتفاظ وآلية ممارسة حقوق المستخدمين وتفاصيل نقل البيانات عبر الحدود إن وجدت. هذه الصفحة لا تغني عن مراجعة قانونية تناسب الاختصاص المعني.",
    termsEyebrow: "FLOWER · الشروط", termsTitle: "شروط الاستخدام", termsIntro: "باستخدامك موقع Flower أو مجتمعه، فإنك توافق على الالتزام بهذه القواعد الأساسية وقواعد المنصة المعمول بها. يُمنع استخدام Flower للخداع أو التهديد أو المضايقة أو انتحال صفة الإدارة أو نشر البرمجيات الضارة أو التدخل في حسابات المستخدمين الآخرين.",
    ordersPayments: "الطلبات والمدفوعات", ordersPaymentsText: "يجب تأكيد المنتج والسعر والعملة والتوفر وتفاصيل التسليم عبر تذكرة دعم تُفتح من سيرفر Flower الرسمي قبل الدفع. لا ترسل أي دفعة استجابةً لرسائل خاصة غير مطلوبة. احتفظ بالتذكرة وإيصال المعاملة. يجب توضيح شروط الإلغاء والاسترداد المعمول بها والاتفاق عليها قبل الدفع؛ تواصل مع الدعم الرسمي إذا لم تكن واضحة.",
    accountSafety: "أمان الحساب والمجتمع", accountSafetyText: "تقع على عاتقك مسؤولية حماية حسابي Discord والبريد الإلكتروني. لن يطلب فريق Flower كلمات المرور أو رموز الجلسات أو رموز التحقق لمرة واحدة أو الرموز الاحتياطية أو رموز تسجيل الدخول عبر QR مطلقاً. يُمنع انتحال الشخصية والتصيّد وطلبات الدفع الاحتيالية ومحاولات الحصول على بيانات دخول الآخرين.",
    thirdPartyServices: "خدمات الجهات الخارجية", thirdPartyServicesText: "قد تعتمد ميزات تسجيل الدخول والمجتمع على Discord ومزودي البنية التحتية. وتخضع خدماتهم لشروط الاستخدام وسياسات الخصوصية الخاصة بهم. لا يتحكم Flower بالخدمات الخارجية أو الرسائل المرسلة خارج قنواته الرسمية.",
    changesContact: "التعديلات والتواصل", changesContactText: "قد تُحدّث هذه الشروط عند تغيير الخدمة. النسخة المنشورة في هذه الصفحة هي النسخة الحالية لشروط الموقع. للاستفسارات، استخدم سيرفر Flower الرسمي المرتبط من الموقع.",
    termsLegalNote: "تنبيه مهم: هذه سياسة تشغيلية أساسية وليست رأياً قانونياً. قبل قبول الطلبات العامة، ينبغي للمسؤول إضافة اسم الشخص أو الجهة المسؤولة قانونياً والاختصاص القضائي وبيانات التواصل وشروط الاسترداد والإلغاء الدقيقة وأي إفصاحات إلزامية للمستهلك، بعد مراجعة قانونية محلية.",
    backToShop: "العودة إلى المتجر", rankDetails: "تفاصيل الرتبة", perksPermissions: "المميزات والصلاحيات", closeDetails: "إغلاق", showDetails: "التفاصيل", requestDiscord: "اطلب عبر تذكرة Discord", ticketNotConfigured: "سيُضاف رابط تذكرة Discord لاحقاً.",
  },
} as const;

type MessageKey = keyof typeof messages.en;

type LocaleContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children, initialLocale = "ar" }: { children: React.ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.cookie = `flower-locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, [locale]);

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    dir: locale === "ar" ? "rtl" : "ltr",
    setLocale: setLocaleState,
    t: (key) => messages[locale][key],
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
