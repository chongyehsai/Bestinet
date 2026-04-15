export type Language = "en" | "ms";

export interface KBEntry {
  id: string;
  keywords: string[];
  patterns: RegExp[];
  question: Record<Language, string>;
  answer: Record<Language, string>;
  category: string;
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  ms: "Bahasa Melayu",
};

export const UI_TEXT: Record<
  Language,
  {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    escalate: string;
    escalateMsg: string;
    welcome: string;
    poweredBy: string;
    disclaimer: string;
    quickActions: string;
  }
> = {
  en: {
    title: "e-Pekerja AI Assistant",
    subtitle: "Foreign Worker Management System",
    placeholder: "Type your question here...",
    send: "Send",
    escalate: "Speak to Officer",
    escalateMsg:
      "Your request has been escalated to a human officer. A support agent will contact you shortly. Reference number: #ESC-{ref}",
    welcome:
      "Hello! I'm the e-Pekerja AI Assistant. I can help you with information about foreign worker permits, employer registration, compliance requirements, and more. How can I assist you today?",
    poweredBy: "AI-Assisted Informational Chatbot — Proof of Concept",
    disclaimer:
      "This AI assistant provides general information only. It does not make decisions, access personal data, or modify records. For official actions, please contact an e-Pekerja officer.",
    quickActions: "Quick Topics",
  },
  ms: {
    title: "Pembantu AI e-Pekerja",
    subtitle: "Sistem Pengurusan Pekerja Asing",
    placeholder: "Taip soalan anda di sini...",
    send: "Hantar",
    escalate: "Bercakap dengan Pegawai",
    escalateMsg:
      "Permintaan anda telah dimajukan kepada pegawai. Ejen sokongan akan menghubungi anda tidak lama lagi. Nombor rujukan: #ESC-{ref}",
    welcome:
      "Hai! Saya Pembantu AI e-Pekerja. Saya boleh membantu anda dengan maklumat tentang permit pekerja asing, pendaftaran majikan, keperluan pematuhan, dan lain-lain. Bagaimana saya boleh membantu anda hari ini?",
    poweredBy: "Chatbot Maklumat Berbantukan AI — Bukti Konsep",
    disclaimer:
      "Pembantu AI ini memberikan maklumat umum sahaja. Ia tidak membuat keputusan, mengakses data peribadi, atau mengubah rekod. Untuk tindakan rasmi, sila hubungi pegawai e-Pekerja.",
    quickActions: "Topik Pantas",
  },
};

export const QUICK_TOPICS: Record<Language, string[]> = {
  en: [
    "How to apply for a work permit?",
    "Employer registration process",
    "Required documents for foreign workers",
    "How to check application status?",
    "Renewal of work permit",
    "Compliance requirements",
  ],
  ms: [
    "Bagaimana memohon permit kerja?",
    "Proses pendaftaran majikan",
    "Dokumen diperlukan untuk pekerja asing",
    "Bagaimana semak status permohonan?",
    "Pembaharuan permit kerja",
    "Keperluan pematuhan",
  ],
};

export const CATEGORIES = [
  "Work Permits",
  "Employer Registration",
  "Required Documents",
  "Application Status",
  "Compliance",
  "Fees & Payment",
  "Medical (FOMEMA)",
  "Levy",
  "Repatriation",
  "Sector Transfer",
  "Recruitment Agents",
  "Quota",
  "Penalties",
  "Appeals",
  "Biometric",
  "Insurance",
  "Accommodation",
  "Minimum Wage",
  "Contact & Support",
] as const;

export const knowledgeBase: KBEntry[] = [
  // ─── Work Permits ────────────────────────────────────────────
  {
    id: "work_permit_apply",
    keywords: ["apply", "work permit", "permit", "application", "mohon", "permit kerja", "permohonan"],
    patterns: [/\b(apply|new\s*(permit|application)|how\s*to\s*(get|apply)|mohon|permohonan\s*baru)\b/i],
    category: "Work Permits",
    question: {
      en: "How do I apply for a foreign worker work permit?",
      ms: "Bagaimana saya memohon permit kerja pekerja asing?",
    },
    answer: {
      en: `Here's how to apply for a foreign worker work permit through e-Pekerja:

**Step 1: Employer Registration**
Ensure your company is registered in e-Pekerja with a valid profile and approved worker quota.

**Step 2: Submit New Application**
Log in to the e-Pekerja portal → Navigate to **'New Application'** → Fill in:
- Worker personal details (name, passport number, nationality)
- Job information (position, sector, work location)
- Upload required documents

**Step 3: Required Documents**
- Valid passport (minimum 18 months validity)
- Recent passport-sized photograph
- FOMEMA medical certificate
- Signed employment contract
- Employer's business license

**Step 4: Payment**
Pay processing fees via the e-Pekerja payment gateway (online banking, credit/debit card).

**Step 5: Processing**
Applications are reviewed by the relevant authority. Typical processing time is **5–14 working days** depending on the source country.

You can track your application status anytime under **'My Applications'** in the portal.

Would you like more details on any specific step?`,
      ms: `Berikut adalah cara memohon permit kerja pekerja asing melalui e-Pekerja:

**Langkah 1: Pendaftaran Majikan**
Pastikan syarikat anda berdaftar dalam e-Pekerja dengan profil yang sah dan kuota pekerja yang diluluskan.

**Langkah 2: Hantar Permohonan Baru**
Log masuk ke portal e-Pekerja → Navigasi ke **'Permohonan Baru'** → Isi:
- Butiran peribadi pekerja (nama, nombor pasport, kewarganegaraan)
- Maklumat pekerjaan (jawatan, sektor, lokasi kerja)
- Muat naik dokumen yang diperlukan

**Langkah 3: Dokumen Diperlukan**
- Pasport sah (minimum 18 bulan sah laku)
- Gambar bersaiz pasport terkini
- Sijil perubatan FOMEMA
- Kontrak pekerjaan yang ditandatangani
- Lesen perniagaan majikan

**Langkah 4: Pembayaran**
Bayar yuran pemprosesan melalui gerbang pembayaran e-Pekerja.

**Langkah 5: Pemprosesan**
Permohonan disemak oleh pihak berkuasa. Masa pemprosesan biasa: **5–14 hari bekerja**.

Anda boleh semak status permohonan di bahagian **'Permohonan Saya'** di portal.

Ada apa-apa soalan lanjut?`,
    },
  },
  {
    id: "work_permit_renew",
    keywords: ["renew", "renewal", "extend", "extension", "pembaharuan", "lanjut"],
    patterns: [/\b(renew|renewal|extend|extension|pembaharuan|perpanjang|lanjut)\b/i],
    category: "Work Permits",
    question: {
      en: "How do I renew a foreign worker's work permit?",
      ms: "Bagaimana saya membaharui permit kerja pekerja asing?",
    },
    answer: {
      en: `Here's the work permit renewal process:

**When to Apply**
Submit your renewal application **at least 3 months** before the current permit expires. Late renewals may incur penalties.

**Eligibility Checks**
- Worker's passport must be valid for at least **18 months**
- FOMEMA medical examination must be **up to date**
- No outstanding compliance issues on the employer's record

**Renewal Process**
1. Log in to e-Pekerja → Navigate to **'Permit Renewal'**
2. Select the worker from your active worker list
3. Verify the pre-filled details and update if necessary
4. Upload updated documents:
   - New FOMEMA certificate
   - Updated passport pages (if passport was renewed)
   - Current employment contract
5. Pay the renewal fees through the payment gateway

**Processing Time:** 5–10 working days

**Important Notes:**
- Workers **must not continue working** if the permit expires before renewal is processed
- Employers may face **fines and blacklisting** for allowing expired-permit workers to work
- Bulk renewals are available for employers with multiple workers expiring in the same period

Need help with anything else regarding renewals?`,
      ms: `Berikut adalah proses pembaharuan permit kerja:

**Bila Perlu Memohon**
Hantar permohonan pembaharuan **sekurang-kurangnya 3 bulan** sebelum permit semasa tamat. Pembaharuan lewat mungkin dikenakan penalti.

**Semakan Kelayakan**
- Pasport pekerja mesti sah sekurang-kurangnya **18 bulan**
- Pemeriksaan perubatan FOMEMA mesti **terkini**
- Tiada isu pematuhan tertunggak pada rekod majikan

**Proses Pembaharuan**
1. Log masuk ke e-Pekerja → Navigasi ke **'Pembaharuan Permit'**
2. Pilih pekerja dari senarai pekerja aktif anda
3. Sahkan butiran pra-isi dan kemaskini jika perlu
4. Muat naik dokumen terkini
5. Bayar yuran pembaharuan

**Masa Pemprosesan:** 5–10 hari bekerja

**Penting:** Pekerja **tidak boleh terus bekerja** jika permit tamat sebelum pembaharuan diproses.

Ada soalan lain?`,
    },
  },

  // ─── Employer Registration ───────────────────────────────────
  {
    id: "employer_registration",
    keywords: ["employer", "register", "registration", "company", "majikan", "daftar", "pendaftaran", "syarikat"],
    patterns: [/\b(employer|register|registration|company\s*register|majikan|daftar|pendaftaran)\b/i],
    category: "Employer Registration",
    question: {
      en: "How does an employer register on e-Pekerja?",
      ms: "Bagaimana majikan mendaftar di e-Pekerja?",
    },
    answer: {
      en: `Here's how to register as an employer on e-Pekerja:

**Step 1: Access the Portal**
Visit the official e-Pekerja website and click **'Employer Registration'**.

**Step 2: Company Information**
Provide:
- Company registration number (SSM)
- Business license number and details
- Registered company address
- Business sector and nature of operations

**Step 3: Authorized Representative**
Designate an authorized person:
- Full name and IC/passport number
- Position in the company
- Contact number and email address

**Step 4: Document Upload**
- SSM registration certificate (Form 9 / Form 13)
- Valid business license
- Authorized representative's IC/passport copy
- Company letterhead authorization letter

**Step 5: Verification**
Your registration will be verified by the relevant authority within **3–5 working days**.

**Step 6: Account Activation**
Upon approval, login credentials will be sent to the registered email address.

**Tips:**
- Ensure all documents are **valid and not expired**
- Company details must match SSM records exactly
- You'll need an approved **worker quota** before submitting applications

Would you like to know about the quota application process?`,
      ms: `Berikut cara mendaftar sebagai majikan di e-Pekerja:

**Langkah 1: Akses Portal**
Lawati laman web rasmi e-Pekerja dan klik **'Pendaftaran Majikan'**.

**Langkah 2: Maklumat Syarikat**
Berikan nombor pendaftaran SSM, butiran lesen perniagaan, alamat syarikat, dan sektor perniagaan.

**Langkah 3: Wakil Sah**
Lantik seorang yang diberi kuasa dengan butiran IC/pasport dan maklumat hubungan.

**Langkah 4: Muat Naik Dokumen**
- Sijil pendaftaran SSM
- Lesen perniagaan yang sah
- Salinan IC/pasport wakil sah
- Surat kebenaran syarikat

**Langkah 5: Pengesahan**
Pendaftaran akan disahkan dalam **3–5 hari bekerja**.

**Langkah 6: Pengaktifan Akaun**
Kelayakan log masuk akan dihantar melalui emel selepas kelulusan.

Ada soalan lain tentang pendaftaran?`,
    },
  },

  // ─── Required Documents ──────────────────────────────────────
  {
    id: "documents_required",
    keywords: ["document", "required", "documents", "what do i need", "dokumen", "diperlukan", "apa yang diperlukan"],
    patterns: [/\b(document|documents|required|what\s*do\s*i\s*need|dokumen|diperlukan|persyaratan)\b/i],
    category: "Required Documents",
    question: {
      en: "What documents are required for foreign worker applications?",
      ms: "Apakah dokumen yang diperlukan untuk permohonan pekerja asing?",
    },
    answer: {
      en: `Here are the documents required for foreign worker applications:

**Worker Documents:**
- Valid passport (minimum **18 months** validity remaining)
- Recent passport-sized photograph (white background, taken within 3 months)
- FOMEMA medical examination certificate
- Security screening clearance

**Employer Documents:**
- Valid SSM registration certificate
- Current business license
- Approved worker quota letter from the relevant ministry
- Employment contract (signed by both employer and worker)

**Additional Documents (if applicable):**
- Skills certification for specialized roles (e.g., welding, electrical)
- Educational certificates (must be translated and certified if not in English/Malay)
- Previous work permit copy (for renewal applications)
- Insurance coverage documentation

**Document Requirements:**
- All documents must be **clear, legible, and in approved format**
- Translated documents must be **certified by an authorized translator**
- Scanned copies should be in **PDF or JPEG format, under 5MB each**
- Passport photos must meet **ICAO biometric standards**

Shall I explain any specific document requirement in more detail?`,
      ms: `Berikut adalah dokumen yang diperlukan untuk permohonan pekerja asing:

**Dokumen Pekerja:**
- Pasport sah (minimum **18 bulan** sah laku)
- Gambar bersaiz pasport terkini (latar belakang putih)
- Sijil pemeriksaan perubatan FOMEMA
- Pelepasan saringan keselamatan

**Dokumen Majikan:**
- Sijil pendaftaran SSM yang sah
- Lesen perniagaan semasa
- Surat kuota pekerja yang diluluskan
- Kontrak pekerjaan (ditandatangani kedua-dua pihak)

**Dokumen Tambahan (jika berkenaan):**
- Sijil kemahiran untuk jawatan khusus
- Sijil pendidikan (mesti diterjemah dan disahkan)
- Salinan permit kerja terdahulu (untuk pembaharuan)

Semua dokumen mestilah **jelas, boleh dibaca, dan dalam format yang diluluskan**.

Ada soalan lanjut tentang dokumen?`,
    },
  },

  // ─── Application Status ──────────────────────────────────────
  {
    id: "application_status",
    keywords: ["status", "check", "track", "application status", "semak", "semakan", "cek"],
    patterns: [/\b(status|check|track|where\s*is\s*my|semak|semakan|cek|lacak)\b/i],
    category: "Application Status",
    question: {
      en: "How can I check my application status?",
      ms: "Bagaimana saya boleh semak status permohonan saya?",
    },
    answer: {
      en: `You can check your application status through e-Pekerja in several ways:

**Method 1: e-Pekerja Portal**
Log in to your account → Go to **'My Applications'** or **'Application Tracking'**. Your current status will be displayed for each submission.

**Status Types:**
- **Submitted** — Application received and queued for review
- **Under Review** — Being processed by the relevant authority
- **Additional Info Required** — You need to provide more documents or clarification
- **Approved** — Application approved — proceed with next steps
- **Rejected** — Not approved (reason will be provided)

**Method 2: Notifications**
You will receive **email and SMS notifications** automatically when your status changes.

**Method 3: AI Assistant**
You can ask me about general status inquiries anytime (though I cannot access specific application records for security reasons).

**If your application is delayed:**
- Standard processing: 5–14 working days
- If it exceeds this period, contact e-Pekerja support with your **application reference number**
- Do not submit duplicate applications — this may cause further delays

Is there anything else I can help with?`,
      ms: `Anda boleh semak status permohonan melalui e-Pekerja:

**Kaedah 1: Portal e-Pekerja**
Log masuk → Pergi ke **'Permohonan Saya'**. Status semasa akan dipaparkan.

**Jenis Status:**
- **Dihantar** — Diterima dan menunggu semakan
- **Dalam Semakan** — Sedang diproses
- **Maklumat Tambahan Diperlukan** — Perlu berikan lebih dokumen
- **Diluluskan** — Diluluskan
- **Ditolak** — Tidak diluluskan (sebab diberikan)

**Kaedah 2: Notifikasi**
Anda akan menerima notifikasi **emel dan SMS** secara automatik.

**Jika permohonan lewat:**
Masa pemprosesan standard: 5–14 hari bekerja. Jika melebihi, hubungi sokongan e-Pekerja dengan **nombor rujukan** anda.

Ada soalan lain?`,
    },
  },

  // ─── Compliance ──────────────────────────────────────────────
  {
    id: "compliance",
    keywords: ["compliance", "rules", "regulation", "penalty", "pematuhan", "peraturan"],
    patterns: [/\b(compliance|comply|regulation|rules?|pematuhan|peraturan|kepatuhan)\b/i],
    category: "Compliance",
    question: {
      en: "What are the compliance requirements for employers?",
      ms: "Apakah keperluan pematuhan untuk majikan?",
    },
    answer: {
      en: `Here are the key compliance requirements for employers with foreign workers:

**Mandatory Requirements:**
- Maintain **valid work permits** for all foreign workers at all times
- Ensure workers undergo **mandatory FOMEMA medical examinations** annually
- Provide **employment contracts** that meet minimum standards
- Pay **levies and fees** on time through e-Pekerja
- Report worker **arrivals, departures, and terminations** through e-Pekerja within 14 days
- Provide **adequate accommodation** meeting prescribed standards
- Maintain **SOCSO/insurance coverage** for all workers

**Prohibited Practices:**
- Hiring workers without valid permits
- Withholding worker **passports or personal documents**
- Paying below **minimum wage** (currently RM1,500/month)
- Employing workers in **sectors not approved** in their permit
- Making unauthorized deductions from worker salaries
- Failing to provide adequate rest days (minimum 1 per week)

**Penalties for Non-Compliance:**
- Fines ranging from **RM10,000 to RM50,000** per offence
- **Blacklisting** from hiring foreign workers
- Possible **prosecution** under the Immigration Act
- Revocation of existing worker quotas

**AI Compliance Monitoring:**
e-Pekerja now uses AI to proactively flag potential compliance issues. All flags are **advisory** and require human review before any enforcement action.

Would you like more information on a specific compliance area?`,
      ms: `Berikut keperluan pematuhan utama untuk majikan pekerja asing:

**Keperluan Wajib:**
- Mengekalkan **permit kerja yang sah** untuk semua pekerja asing
- Memastikan pekerja menjalani **pemeriksaan FOMEMA** setiap tahun
- Menyediakan **kontrak pekerjaan** yang memenuhi standard minimum
- Membayar **levi dan yuran** tepat pada masanya
- Melaporkan **kedatangan, pelepasan, dan penamatan** pekerja dalam 14 hari
- Menyediakan **penginapan yang mencukupi**

**Amalan Dilarang:**
- Menggaji pekerja tanpa permit yang sah
- Menahan **pasport atau dokumen** pekerja
- Membayar di bawah **gaji minimum** (RM1,500/bulan)
- Menggaji pekerja dalam **sektor yang tidak diluluskan**

**Penalti:**
- Denda **RM10,000 hingga RM50,000** setiap kesalahan
- **Senarai hitam** daripada menggaji pekerja asing
- Kemungkinan **pendakwaan**

Ada soalan lanjut?`,
    },
  },

  // ─── Fees & Payment ──────────────────────────────────────────
  {
    id: "fees",
    keywords: ["fee", "cost", "price", "payment", "levy", "yuran", "kos", "bayaran", "levi", "berapa"],
    patterns: [/\b(fee|fees|cost|price|payment|how\s*much|yuran|kos|bayaran|biaya|harga|berapa)\b/i],
    category: "Fees & Payment",
    question: {
      en: "What are the fees for e-Pekerja services?",
      ms: "Apakah yuran untuk perkhidmatan e-Pekerja?",
    },
    answer: {
      en: `e-Pekerja fees vary by service type and source country. Here's a general breakdown:

**Processing Fees:**
- New Work Permit Application: RM200 – RM500
- Permit Renewal: RM150 – RM400
- Employer Registration: RM100
- Sector/Employer Transfer: RM200

**Worker Levy (Annual):**
- Manufacturing: RM1,250
- Construction: RM1,250
- Agriculture: RM640
- Services: RM1,850
- Plantation: RM640

**Other Fees:**
- **FOMEMA Medical Examination:** RM180 – RM230
- **Security Bond:** RM250 (refundable upon proper repatriation)
- **Visa Processing:** RM30 – RM100
- **Immigration Pass:** Varies by country

**Payment Methods:**
All fees are payable through the e-Pekerja payment gateway:
- Online banking (FPX)
- Credit/debit card (Visa, Mastercard)
- Approved bank counter payments

**Note:** Fees are subject to change. For the most current fee schedule, please refer to the official e-Pekerja portal or contact support.

Would you like details on any specific fee category?`,
      ms: `Yuran e-Pekerja berbeza mengikut jenis perkhidmatan dan negara sumber:

**Yuran Pemprosesan:**
- Permohonan permit baru: RM200 – RM500
- Pembaharuan permit: RM150 – RM400
- Pendaftaran majikan: RM100

**Levi Pekerja (Tahunan):**
- Pembuatan: RM1,250
- Pembinaan: RM1,250
- Pertanian: RM640
- Perkhidmatan: RM1,850

**Yuran Lain:**
- Pemeriksaan FOMEMA: RM180 – RM230
- Bon jaminan: RM250 (boleh dikembalikan)
- Pemprosesan visa: RM30 – RM100

**Kaedah Pembayaran:**
Semua yuran boleh dibayar melalui gerbang pembayaran e-Pekerja (perbankan dalam talian, kad kredit/debit).

Ada soalan lanjut tentang yuran?`,
    },
  },

  // ─── Medical (FOMEMA) ────────────────────────────────────────
  {
    id: "fomema",
    keywords: ["fomema", "medical", "health check", "medical exam", "perubatan", "kesihatan"],
    patterns: [/\b(fomema|medical|health\s*check|medical\s*exam|perubatan|kesihatan|medis)\b/i],
    category: "Medical (FOMEMA)",
    question: {
      en: "What is FOMEMA and how does it work?",
      ms: "Apa itu FOMEMA dan bagaimana ia berfungsi?",
    },
    answer: {
      en: `Here's what you need to know about FOMEMA medical examinations:

**What is FOMEMA?**
FOMEMA (Foreign Workers Medical Examination Monitoring Agency) conducts mandatory medical screenings for all foreign workers in Malaysia.

**When is it Required?**
- Before first work permit issuance
- Annually for permit renewal
- Within 1 month of arrival in Malaysia

**What it Covers:**
- General physical examination
- Chest X-ray (tuberculosis screening)
- Blood tests (HIV, Hepatitis B, malaria)
- Urine tests (drug screening, kidney function)
- Pregnancy test (for female workers)

**Where to Get Examined:**
Only at **FOMEMA-registered clinics and hospitals**. A list is available on the FOMEMA website.

**Cost:** RM180 – RM230 per examination

**Results:**
- **Fit** — Worker is medically cleared
- **Unfit** — Worker fails medical and must be repatriated within 14 days
- **Pending** — Further tests required

Results are automatically uploaded to e-Pekerja within 3–5 working days.

Would you like more details about FOMEMA?`,
      ms: `Berikut maklumat penting mengenai pemeriksaan perubatan FOMEMA:

**Apa itu FOMEMA?**
FOMEMA menjalankan pemeriksaan perubatan wajib untuk semua pekerja asing di Malaysia.

**Bila Diperlukan?**
- Sebelum pengeluaran permit kerja pertama
- Setiap tahun untuk pembaharuan permit
- Dalam 1 bulan selepas ketibaan di Malaysia

**Pemeriksaan Meliputi:**
- Pemeriksaan fizikal umum
- X-ray dada (saringan tuberkulosis)
- Ujian darah (HIV, Hepatitis B, malaria)
- Ujian air kencing (saringan dadah)

**Kos:** RM180 – RM230

**Keputusan:** Fit (sihat), Unfit (tidak sihat — perlu dihantar balik), atau Pending.

Ada soalan lain tentang FOMEMA?`,
    },
  },

  // ─── Levy ────────────────────────────────────────────────────
  {
    id: "levy",
    keywords: ["levy", "levi", "annual levy"],
    patterns: [/\b(levy|levi)\b/i],
    category: "Levy",
    question: {
      en: "What are the foreign worker levy rates?",
      ms: "Apakah kadar levi pekerja asing?",
    },
    answer: {
      en: `Here's information about foreign worker levies:

**What is the Worker Levy?**
An annual fee paid by employers for each foreign worker employed. The levy varies by sector.

**Levy Rates by Sector:**
- Manufacturing: RM1,250
- Construction: RM1,250
- Services: RM1,850
- Agriculture: RM640
- Plantation: RM640

**Important Rules:**
- The levy is the **employer's responsibility** — it cannot be deducted from the worker's salary
- Levies must be paid **on time** through e-Pekerja
- Late payment incurs a **10% penalty**
- Unpaid levies may result in permit suspension

**Payment:**
Through the e-Pekerja payment gateway. Employers can pay for individual workers or in bulk.

Would you like to know more about levies?`,
      ms: `Berikut maklumat mengenai levi pekerja asing:

**Apa itu Levi Pekerja?**
Yuran tahunan yang dibayar oleh majikan untuk setiap pekerja asing. Levi berbeza mengikut sektor.

**Kadar Levi:**
- Pembuatan: RM1,250/tahun
- Pembinaan: RM1,250/tahun
- Perkhidmatan: RM1,850/tahun
- Pertanian: RM640/tahun

**Penting:** Levi adalah tanggungjawab **majikan** dan tidak boleh ditolak daripada gaji pekerja.

Ada soalan lain?`,
    },
  },

  // ─── Repatriation ────────────────────────────────────────────
  {
    id: "repatriation",
    keywords: ["repatriation", "send back", "return home", "hantar balik", "pulang"],
    patterns: [/\b(repatri|send\s*back|return\s*(home|country)|hantar\s*balik|pulang)\b/i],
    category: "Repatriation",
    question: {
      en: "What is the worker repatriation process?",
      ms: "Apakah proses penghantaran balik pekerja?",
    },
    answer: {
      en: `Here's the process for worker repatriation:

**When Repatriation is Required:**
- Work permit has expired and not renewed
- Worker found medically unfit (FOMEMA)
- Termination of employment
- Deportation order by immigration authorities
- Worker's request to return home

**Process:**
1. **Notify e-Pekerja** — Submit repatriation notice through the portal
2. **Cancel Work Permit** — The permit must be formally cancelled
3. **Settle Obligations** — Ensure all wages and entitlements are paid
4. **Arrange Transport** — Employer bears the cost of return transportation
5. **Security Bond Refund** — Claim refund within 6 months of confirmed departure

**Timeline:** Must be completed within **14 days** of permit expiry or termination.

**Employer Responsibilities:**
- Bear all repatriation costs
- Ensure worker's passport is returned
- Report departure through e-Pekerja

Would you like more details on repatriation procedures?`,
      ms: `Berikut proses penghantaran balik pekerja:

**Bila Diperlukan:**
- Permit kerja tamat dan tidak diperbaharui
- Pekerja didapati tidak sihat (FOMEMA)
- Penamatan pekerjaan

**Proses:**
1. Maklumkan e-Pekerja melalui portal
2. Batalkan permit kerja
3. Selesaikan semua gaji dan hak pekerja
4. Aturkan pengangkutan pulang (kos ditanggung majikan)
5. Tuntut pemulangan bon jaminan

Mesti diselesaikan dalam **14 hari**.

Ada soalan lain?`,
    },
  },

  // ─── Sector Transfer ─────────────────────────────────────────
  {
    id: "sector_change",
    keywords: ["change sector", "sector change", "sector transfer", "tukar sektor", "pindah sektor"],
    patterns: [/\b(change\s*sector|sector\s*(change|transfer)|tukar\s*sektor|pindah\s*sektor)\b/i],
    category: "Sector Transfer",
    question: {
      en: "How do I process a sector or employer transfer?",
      ms: "Bagaimana memproses pertukaran sektor atau majikan?",
    },
    answer: {
      en: `Here's how to process a sector or employer transfer:

**Sector/Employer Transfer Process:**
1. Submit a transfer request through e-Pekerja
2. Both the current and new employer must approve the transfer
3. The new employer must have an approved quota in the target sector
4. Worker's permit will be updated to reflect the new sector/employer
5. Processing fee: approximately RM200

**Requirements:**
- Worker's current permit must still be valid
- No outstanding compliance issues on either employer's record
- Transfer must be within an approved sector combination
- New employment contract required

**Processing Time:** 7–14 working days

**Note:** Not all sector combinations are permitted. Consult with e-Pekerja support to confirm eligibility before applying.

Would you like more details?`,
      ms: `Berikut cara memproses pertukaran sektor atau majikan. Hantar permohonan pertukaran melalui e-Pekerja. Kedua-dua majikan semasa dan baru mesti meluluskan. Yuran pemprosesan: lebih kurang RM200. Masa pemprosesan: 7–14 hari bekerja. Hubungi sokongan e-Pekerja untuk sahkan kelayakan sebelum memohon.`,
    },
  },

  // ─── Recruitment Agents ──────────────────────────────────────
  {
    id: "agent",
    keywords: ["agent", "agency", "recruitment agent", "agen", "agensi"],
    patterns: [/\b(agent|agency|recruitment\s*agent|agen|agensi)\b/i],
    category: "Recruitment Agents",
    question: {
      en: "What should I know about recruitment agents?",
      ms: "Apa yang perlu saya tahu tentang agen pengambilan?",
    },
    answer: {
      en: `Here's what you need to know about recruitment agents:

**Registered Agents:**
All recruitment agents must be **registered and licensed** by the relevant authority to operate within e-Pekerja.

**Agent Responsibilities:**
- Assist employers in the recruitment process
- Ensure proper documentation
- Facilitate worker orientation and preparation
- Act as intermediary between source country and Malaysia

**Agent Fees:**
- Agent fees are **regulated** and must not exceed prescribed limits
- Workers should **not be charged excessive recruitment fees**
- Any complaints about overcharging can be reported through e-Pekerja

**Verification:**
You can verify an agent's registration status through the e-Pekerja portal under **'Agent Verification'**.

**Reporting Issues:**
If you encounter issues with a recruitment agent, please escalate to a human officer for investigation.

Would you like more information?`,
      ms: `Berikut maklumat mengenai agen pengambilan pekerja. Semua agen mesti **berdaftar dan berlesen**. Agen bertanggungjawab membantu proses pengambilan, memastikan dokumentasi yang betul, dan memudahkan orientasi pekerja. Yuran agen dikawal selia dan tidak boleh melebihi had yang ditetapkan. Anda boleh sahkan status pendaftaran agen melalui portal e-Pekerja. Jika ada masalah, sila hubungi pegawai e-Pekerja.`,
    },
  },

  // ─── Quota ───────────────────────────────────────────────────
  {
    id: "quota",
    keywords: ["quota", "kuota", "worker quota"],
    patterns: [/\b(quota|kuota)\b/i],
    category: "Quota",
    question: {
      en: "How does the worker quota system work?",
      ms: "Bagaimana sistem kuota pekerja berfungsi?",
    },
    answer: {
      en: `Here's information about worker quotas:

**What is a Worker Quota?**
A quota is the approved number of foreign workers an employer is permitted to hire, issued by the relevant ministry.

**How to Apply:**
1. Submit quota application through the relevant ministry's portal
2. Provide business justification and workforce planning details
3. Include company financial statements and business license
4. Quota is assessed based on business size, sector, and local workforce ratio

**Quota Types:**
- **Sector-specific** — Allocated for specific sectors only
- **Company-specific** — Based on the individual company's needs

**Processing Time:** 2–4 weeks depending on the ministry

You must have an approved quota before submitting any worker applications through e-Pekerja.

Would you like more details?`,
      ms: `Berikut maklumat mengenai kuota pekerja. Kuota adalah bilangan pekerja asing yang diluluskan untuk digaji oleh majikan. Mohon melalui portal kementerian berkaitan. Kuota dinilai berdasarkan saiz perniagaan, sektor, dan nisbah tenaga kerja tempatan. Masa pemprosesan: 2–4 minggu. Anda mesti ada kuota yang diluluskan sebelum menghantar permohonan pekerja melalui e-Pekerja.`,
    },
  },

  // ─── Penalties ───────────────────────────────────────────────
  {
    id: "penalty",
    keywords: ["penalty", "fine", "penalti", "denda", "compound"],
    patterns: [/\b(penalty|fine|penalti|denda|compound)\b/i],
    category: "Penalties",
    question: {
      en: "What are the penalties for non-compliance?",
      ms: "Apakah penalti untuk ketidakpatuhan?",
    },
    answer: {
      en: `Here are the penalties for non-compliance:

**Common Offences & Penalties:**
- Employing worker without valid permit: RM10,000 – RM50,000 fine and/or imprisonment
- Withholding worker's passport: RM10,000 – RM50,000 fine
- Late permit renewal: RM1,000 – RM5,000 compound
- Late levy payment: 10% surcharge on outstanding amount
- Failure to report worker departure: RM5,000 – RM10,000 fine
- Employing in unapproved sector: RM20,000 – RM50,000 fine
- Below minimum wage: RM10,000 per worker

**Additional Consequences:**
- **Blacklisting** from hiring foreign workers (temporary or permanent)
- **Quota revocation** for serious or repeated offences
- **Criminal prosecution** under the Immigration Act 1959/63

**Appeal Process:**
Employers may appeal penalties through the proper administrative channels. For details on the appeal process, please escalate to a human officer.

Would you like more information?`,
      ms: `Berikut penalti untuk ketidakpatuhan. Menggaji pekerja tanpa permit: RM10,000–RM50,000. Menahan pasport pekerja: RM10,000–RM50,000. Pembaharuan lewat: RM1,000–RM5,000. Bayaran levi lewat: surcaj 10%. Majikan juga mungkin disenarai hitam atau didakwa. Untuk maklumat lanjut, sila hubungi pegawai e-Pekerja.`,
    },
  },

  // ─── Appeals ─────────────────────────────────────────────────
  {
    id: "appeal",
    keywords: ["appeal", "rayuan", "banding"],
    patterns: [/\b(appeal|rayuan|banding)\b/i],
    category: "Appeals",
    question: {
      en: "How do I appeal a decision?",
      ms: "Bagaimana saya merayu keputusan?",
    },
    answer: {
      en: `Here's information about the appeal process:

**When to Appeal:**
- Application rejected
- Penalty or compound issued
- Quota application denied
- Blacklisting decision

**Appeal Process:**
1. Submit a formal appeal through e-Pekerja within **14 days** of the decision
2. Provide supporting documents and justification
3. Pay the appeal processing fee (if applicable)
4. The appeal will be reviewed by a senior officer or review panel
5. Decision communicated within **30 working days**

**Important:** For specific appeal guidance, I recommend speaking to a human officer who can review your case details. Please use the **'Speak to Officer'** button for personalized assistance.

Would you like help with anything else?`,
      ms: `Berikut maklumat tentang proses rayuan. Hantar rayuan rasmi melalui e-Pekerja dalam **14 hari** dari keputusan. Sediakan dokumen sokongan. Keputusan rayuan dalam **30 hari bekerja**. Untuk panduan khusus, sila hubungi pegawai e-Pekerja.`,
    },
  },

  // ─── Biometric ───────────────────────────────────────────────
  {
    id: "biometric",
    keywords: ["biometric", "fingerprint", "cap jari", "sidik jari"],
    patterns: [/\b(biometric|fingerprint|cap\s*jari|sidik\s*jari)\b/i],
    category: "Biometric",
    question: {
      en: "What are the biometric requirements?",
      ms: "Apakah keperluan biometrik?",
    },
    answer: {
      en: `Here's information about biometric requirements:

**Biometric Registration:**
All foreign workers are required to register their biometrics (fingerprints) upon arrival in Malaysia as part of the immigration process.

**Where:**
- Immigration checkpoints at ports of entry
- Designated immigration offices

**What's Collected:**
- Fingerprint scans (all 10 fingers)
- Facial photograph

**Purpose:**
- Identity verification
- Immigration control
- Security screening

**Note:** Biometric data is handled under strict privacy and data protection protocols. The e-Pekerja AI Assistant does **not** have access to any biometric data.

Is there anything else I can help with?`,
      ms: `Semua pekerja asing perlu mendaftar biometrik (cap jari) semasa ketibaan di Malaysia. Ini dilakukan di pusat pemeriksaan imigresen. Data biometrik dikendalikan di bawah protokol perlindungan data yang ketat. Pembantu AI ini **tidak** mempunyai akses kepada data biometrik. Ada soalan lain?`,
    },
  },

  // ─── Insurance ───────────────────────────────────────────────
  {
    id: "insurance",
    keywords: ["insurance", "insurans", "asuransi", "socso", "perkeso"],
    patterns: [/\b(insurance|insurans|asuransi|socso|perkeso)\b/i],
    category: "Insurance",
    question: {
      en: "What insurance is required for foreign workers?",
      ms: "Apakah insurans yang diperlukan untuk pekerja asing?",
    },
    answer: {
      en: `Here's information about insurance requirements for foreign workers:

**Mandatory Coverage:**
- **SOCSO (PERKESO)** — Foreign Worker Social Security Scheme
  - Employment Injury Scheme coverage
  - Contribution: RM31.10/month (employer) + RM8.80/month (worker)
- **Foreign Workers Compensation Scheme (FWCS)** — if not covered under SOCSO
- **Hospitalization & Surgical Insurance** — Mandatory annual coverage

**What it Covers:**
- Work-related injuries and accidents
- Occupational diseases
- Temporary/permanent disability benefits
- Medical treatment costs
- Funeral benefits

**Employer Responsibilities:**
- Register workers with SOCSO within 30 days of employment
- Maintain valid insurance coverage throughout employment
- Report any workplace injuries within 48 hours

**Important:** Failure to provide insurance coverage is a compliance violation and may result in penalties.

Need more information on insurance?`,
      ms: `Berikut maklumat mengenai insurans untuk pekerja asing. Perlindungan wajib termasuk **PERKESO** dan insurans kemasukan hospital. Majikan mesti mendaftar pekerja dengan PERKESO dalam 30 hari. Kegagalan menyediakan insurans adalah pelanggaran pematuhan. Ada soalan lain?`,
    },
  },

  // ─── Accommodation ───────────────────────────────────────────
  {
    id: "accommodation",
    keywords: ["accommodation", "housing", "hostel", "penginapan", "tempat tinggal"],
    patterns: [/\b(accommodation|housing|hostel|penginapan|tempat\s*tinggal|akomodasi)\b/i],
    category: "Accommodation",
    question: {
      en: "What are the accommodation requirements?",
      ms: "Apakah keperluan penginapan?",
    },
    answer: {
      en: `Here are the accommodation requirements for foreign workers:

**Minimum Standards (Act 446):**
Employers must provide accommodation that meets prescribed standards:

- **Floor space:** Minimum 3.6 sq meters per worker
- **Sleeping area:** Proper beds/bunks (not more than 2 tiers)
- **Sanitation:** 1 toilet per 15 workers, 1 bathroom per 15 workers
- **Kitchen:** Adequate cooking and food storage facilities
- **Ventilation:** Proper windows and airflow
- **Water supply:** Clean water access for drinking, cooking, and washing
- **Safety:** Fire extinguishers, first aid kits, emergency exits

**Inspections:**
- Accommodation is subject to regular inspections by authorities
- Employers must allow access for inspection at any time
- Non-compliance can result in fines of **RM10,000 – RM50,000**

**Centralized Accommodation:**
The government is moving toward centralized worker accommodation in certain areas to improve standards.

Would you like more details about accommodation requirements?`,
      ms: `Majikan mesti menyediakan penginapan yang memenuhi standard minimum (Akta 446). Termasuk ruang lantai minimum 3.6 m² per pekerja, kemudahan sanitasi yang mencukupi, dapur, pengudaraan, dan bekalan air bersih. Penginapan tertakluk kepada pemeriksaan berkala. Ketidakpatuhan boleh dikenakan denda RM10,000–RM50,000. Ada soalan lain?`,
    },
  },

  // ─── Minimum Wage ────────────────────────────────────────────
  {
    id: "minimum_wage",
    keywords: ["minimum wage", "gaji minimum", "salary", "wages", "gaji", "upah"],
    patterns: [/\b(minimum\s*wage|gaji\s*minimum|upah\s*minimum|salary|wages?|gaji|upah)\b/i],
    category: "Minimum Wage",
    question: {
      en: "What are the wage requirements for foreign workers?",
      ms: "Apakah keperluan gaji untuk pekerja asing?",
    },
    answer: {
      en: `Here's information about wage requirements for foreign workers:

**Current Minimum Wage:**
- **RM1,500 per month** (nationwide, effective from 1 May 2022)
- Applies to **all workers** including foreign workers

**Employer Obligations:**
- Pay at least the minimum wage for normal working hours
- Overtime must be paid at **1.5x** the hourly rate
- Rest day work: **2.0x** the hourly rate
- Public holiday work: **3.0x** the hourly rate
- Wages must be paid **within 7 days** after the end of the wage period

**Prohibited Deductions:**
Employers may **not** deduct from wages for:
- Recruitment fees or agent costs
- Levy payments (employer's responsibility)
- Accommodation beyond prescribed limits (max 30% of wage if agreed)
- Equipment or tools needed for work

**Compliance:**
- Payment records must be maintained for at least 6 years
- Workers have the right to file complaints at the Labour Department
- Non-compliance penalties: **RM10,000 per worker**

Need more details about wage requirements?`,
      ms: `Gaji minimum semasa ialah **RM1,500 sebulan** untuk semua pekerja termasuk pekerja asing. Kerja lebih masa mesti dibayar pada kadar 1.5x. Majikan tidak boleh menolak yuran pengambilan, levi, atau kos alatan dari gaji pekerja. Penalti ketidakpatuhan: RM10,000 setiap pekerja. Ada soalan lain?`,
    },
  },

  // ─── Contact & Support ───────────────────────────────────────
  {
    id: "contact_support",
    keywords: ["contact", "support", "help", "phone", "email", "hubungi", "sokongan", "bantuan", "telefon"],
    patterns: [/\b(contact|support|help\s*desk|phone|email|call|hubungi|sokongan|kontak|dukungan)\b/i],
    category: "Contact & Support",
    question: {
      en: "How can I contact e-Pekerja support?",
      ms: "Bagaimana saya boleh menghubungi sokongan e-Pekerja?",
    },
    answer: {
      en: `You can reach e-Pekerja support through the following channels:

**Help Desk**
- Available **Monday – Friday, 9:00 AM – 5:00 PM** (Malaysian time)
- For general inquiries and application support

**Email Support**
- Submit inquiries through the **e-Pekerja portal contact form**
- Response within 1–2 working days

**Walk-in Service Centers**
- Visit the nearest e-Pekerja service center
- Bring your **reference documents and application number**
- Operating hours: 9:00 AM – 4:30 PM (Mon–Fri)

**This AI Assistant**
- Available **24/7** for general information and FAQs
- Multilingual support (English, Bahasa Melayu)
- For complex queries, use the **'Speak to Officer'** button to escalate

**Tips for Faster Support:**
- Always have your **application reference number** ready
- Include your **employer ID** when writing about worker-related issues
- Be specific about the issue you're facing

How else can I assist you?`,
      ms: `Anda boleh menghubungi sokongan e-Pekerja melalui saluran berikut:

**Meja Bantuan**
- Tersedia **Isnin – Jumaat, 9:00 PG – 5:00 PTG**

**Sokongan Emel**
- Hantar pertanyaan melalui **borang hubungan portal e-Pekerja**
- Respons dalam 1–2 hari bekerja

**Pusat Perkhidmatan Walk-in**
- Lawati pusat perkhidmatan e-Pekerja terdekat
- Bawa **dokumen rujukan dan nombor permohonan** anda

**Pembantu AI ini**
- Tersedia **24/7** untuk maklumat umum dan soalan lazim
- Untuk pertanyaan kompleks, gunakan butang **'Bercakap dengan Pegawai'**

Bagaimana lagi saya boleh membantu?`,
    },
  },
];

// ─── Conversational responses (greeting, thanks, out-of-scope, fallback) ───

export const GREETING_RESPONSE: Record<Language, { first: string; returning: string }> = {
  en: {
    first: `Welcome! I'm the e-Pekerja AI Assistant. I can help you with information about:\n\n- Work permit applications and renewals\n- Employer registration\n- Required documents\n- Application status tracking\n- Compliance requirements\n- Fees and payments\n- FOMEMA medical examinations\n- Levy, quotas, and much more!\n\nHow can I assist you today?`,
    returning: `Hello again! What else can I help you with?`,
  },
  ms: {
    first: `Selamat datang! Saya Pembantu AI e-Pekerja. Saya boleh membantu anda dengan maklumat tentang:\n\n- Permohonan dan pembaharuan permit kerja\n- Pendaftaran majikan\n- Dokumen yang diperlukan\n- Status permohonan\n- Keperluan pematuhan\n- Yuran dan pembayaran\n- FOMEMA dan pemeriksaan perubatan\n- Dan banyak lagi!\n\nBagaimana saya boleh membantu anda hari ini?`,
    returning: `Hai! Ada apa-apa lagi yang boleh saya bantu?`,
  },
};

export const THANKS_RESPONSE: Record<Language, string> = {
  en: `You're welcome! If you have any other questions about e-Pekerja, don't hesitate to ask. I'm here to help!\n\nIf you need case-specific assistance, please use the **'Speak to Officer'** button to connect with a human officer.`,
  ms: `Sama-sama! Jika anda ada soalan lain tentang e-Pekerja, jangan teragak-agak untuk bertanya. Saya di sini untuk membantu!\n\nJika anda memerlukan bantuan khusus untuk kes anda, sila gunakan butang **'Bercakap dengan Pegawai'**.`,
};

export const OUT_OF_SCOPE_RESPONSE: Record<Language, string> = {
  en: `I'm sorry, I can only assist with questions related to e-Pekerja and foreign worker management in Malaysia. That topic is outside my scope.\n\nI can help you with:\n- Work permits and renewals\n- Employer registration\n- Compliance and regulations\n- Fees and payments\n- FOMEMA and documentation\n\nIs there an e-Pekerja-related question I can help with?`,
  ms: `Maaf, saya hanya boleh membantu dengan soalan berkaitan e-Pekerja dan pengurusan pekerja asing di Malaysia. Topik itu di luar skop saya.\n\nSaya boleh membantu dengan:\n- Permit kerja dan pembaharuan\n- Pendaftaran majikan\n- Pematuhan dan peraturan\n- Yuran dan pembayaran\n- FOMEMA dan dokumen\n\nAda soalan e-Pekerja yang boleh saya bantu?`,
};

export const FALLBACK_RESPONSE: Record<Language, string> = {
  en: `Thank you for your question. I'm not sure I have specific information on that topic.\n\nHere are the topics I can help with:\n\n- **Work permits** — applications, renewals, sector transfers\n- **Employer registration** — process and requirements\n- **Documents** — required document checklist\n- **Application status** — how to check and status types\n- **Compliance** — requirements, penalties, appeals\n- **Fees & levies** — fee schedules and payment methods\n- **FOMEMA** — medical examinations\n- **Quotas, agents, insurance, accommodation, minimum wage**\n\nOr you can click **'Speak to Officer'** for personalized assistance.`,
  ms: `Terima kasih atas soalan anda. Saya tidak pasti saya mempunyai maklumat tepat mengenai topik tersebut.\n\nBerikut topik yang boleh saya bantu:\n\n- **Permit kerja** — permohonan, pembaharuan, pertukaran sektor\n- **Pendaftaran majikan** — proses dan keperluan\n- **Dokumen** — senarai dokumen yang diperlukan\n- **Status permohonan** — cara semak dan jenis status\n- **Pematuhan** — keperluan, penalti, rayuan\n- **Yuran & levi** — jadual yuran dan kaedah pembayaran\n- **FOMEMA** — pemeriksaan perubatan\n- **Kuota, agen, insurans, penginapan, gaji minimum**\n\nAtau anda boleh klik **'Bercakap dengan Pegawai'** untuk bantuan khusus.`,
};

// ─── Matching logic ────────────────────────────────────────────

function detectLanguage(text: string, defaultLang: Language): Language {
  const msWords = ["bagaimana", "saya", "boleh", "apa", "untuk", "dengan", "perlu", "mohon", "majikan", "pekerja", "permit", "kerja", "dokumen", "bayaran"];
  const msCount = msWords.filter((w) => text.includes(w)).length;
  if (msCount >= 2) return "ms";
  return defaultLang;
}

export function findAnswer(query: string, lang: Language, conversationLength = 0): { answer: string; matchedEntry: KBEntry | null } {
  const normalised = query.toLowerCase().trim();
  const effectiveLang = detectLanguage(normalised, lang);

  // Check greetings
  if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|hai|halo|selamat|assalamualaikum|salam)\b/i.test(normalised)) {
    const g = GREETING_RESPONSE[effectiveLang];
    return { answer: conversationLength <= 1 ? g.first : g.returning, matchedEntry: null };
  }

  // Check thanks
  if (/\b(thank|thanks|terima\s*kasih|tq|appreciated|helpful)\b/i.test(normalised)) {
    return { answer: THANKS_RESPONSE[effectiveLang], matchedEntry: null };
  }

  // Check out-of-scope
  if (/\b(weather|football|recipe|movie|joke|game|crypto|bitcoin|stock|politics|election)\b/i.test(normalised)) {
    return { answer: OUT_OF_SCOPE_RESPONSE[effectiveLang], matchedEntry: null };
  }

  // Match against knowledge base — try patterns first (more precise)
  for (const entry of knowledgeBase) {
    for (const pattern of entry.patterns) {
      if (pattern.test(normalised)) {
        return { answer: entry.answer[effectiveLang], matchedEntry: entry };
      }
    }
  }

  // Fallback: keyword scoring
  let bestMatch: KBEntry | null = null;
  let bestScore = 0;
  for (const entry of knowledgeBase) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (normalised.includes(keyword.toLowerCase())) {
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore > 0) {
    return { answer: bestMatch.answer[effectiveLang], matchedEntry: bestMatch };
  }

  return { answer: FALLBACK_RESPONSE[effectiveLang], matchedEntry: null };
}
