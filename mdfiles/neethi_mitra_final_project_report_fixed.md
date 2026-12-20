# NEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORM

**A PROJECT DESIGN REPORT**

submitted by

| Student Name | Register Number |
| :--- | :--- |
| **MOHAMMED ZIYAN P M** | TOC23CS088 |
| **ROHITH RAJ** | TOC23CS099 |
| **SAHISHNU SATHYARTHY** | TOC23CS102 |
| **SANJAY SUDHEER** | TOC23CS105 |

*to the APJ Abdul Kalam Technological University in partial fulfillment of the requirements for the award of the Degree of*
**Bachelor of Technology in Computer Science & Engineering**
**OCTOBER 2026**
DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING
Toc H Institute of Science & Technology (TIST), Arakkunnam P.O | Mulanthuruthy | Ernakulam | Kerala 682313

---

## CERTIFICATE

This is to certify that the project design report entitled **â€œNEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORMâ€** submitted by **MOHAMMED ZIYAN P M (TOC23CS088)**, **ROHITH RAJ (TOC23CS099)**, **SAHISHNU SATHYARTHY (TOC23CS102)** and **SANJAY SUDHEER (TOC23CS105)** during the seventh semester, is a bona fide record of the project work carried out by them in partial fulfillment of the requirements for the award of B.Tech degree in Computer Science & Engineering of the APJ Abdul Kalam Technological University, under our guidance and supervision, during the academic year 2026 - â€™27. This report in any form has not been submitted to any other University or Institute for any purpose.

* **Dr. N Vishwanath** (Project Guide), Professor, CSE, TIST, Arakkunnam
* **Dr. Sajith P J** (Project Coordinator), Associate Professor, CSE, TIST, Arakkunnam
* **Dr. Sreela Sreedhar**, Professor and Head, Dept. of CSE, TIST, Arakkunnam

---

## DECLARATION

We hereby declare that the project design report â€˜NEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORMâ€™ submitted in partial fulfillment of the requirements for the award of degree of Bachelor of Technology in Computer Science & Engineering, of the APJ Abdul Kalam Technological University, Kerala, is a bonafide work done by us under the supervision of Dr. N Vishwanath, Professor, Dept. of CSE, Toc H Institute of Science and Technology. This submission represents our ideas in our own words and where ideas or words of others have been included, we have adequately and accurately cited and referenced the original sources. We also declare that we have adhered to ethics of academic honesty and integrity and have not misrepresented or fabricated any data or idea or fact or source in our submission. We understand that any violation of the above will be a cause for disciplinary action by the Institute and/or the University and can also evoke penal action from the sources which have thus not been properly cited or from whom proper permission has not been obtained. This report has not been previously formed the basis for the award of any degree, diploma or similar title of any other University.

**Place:** Arakkunnam | **Date:**
MOHAMMED ZIYAN P M, ROHITH RAJ, SAHISHNU SATHYARTHY, SANJAY SUDHEER

---

## MAPPING OF COs WITH POs AND PSOs *(Fixed from PDF)*

| CO / PO-PSO | PO1 | PO2 | PO3 | PO4 | PO5 | PO6 | PO7 | PO8 | PO9 | PO10 | PO11 | PSO1 | PSO2 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **CO1** | 3 | 3 | 3 | 3 | 2 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | 3 |
| **CO2** | 3 | 3 | 3 | | 3 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | 3 |
| **CO3** | 2 | 1 | 2 | | | | | 3 | 2 | 3 | 3 | 3 | 3 |
| **CO4** | 2 | 1 | 2 | 1 | 2 | - | 3 | 3 | 2 | 3 | 3 | 3 | 3 |
| **CO5** | 3 | 3 | 3 | 3 | | | | 3 | 2 | | 3 | 3 | 3 |
| **CO6** | 3 | 1 | 3 | 1 | 2 | | 2 | 3 | 3 | 2 | 3 | 3 | 3 |

---

## ABSTRACT

Citizens confronting consumer disputesâ€”such as defective goods, delayed refunds, and service deficienciesâ€”frequently face significant barriers due to complex statutory drafting and fragmented official portals like India Code, the National Consumer Helpline, and e-Jagriti. While general-purpose generative artificial intelligence models provide fluent conversational responses, they lack deterministic legal grounding and are prone to hallucinations and unsupported assertions. To address these challenges, **NEETHI MITRA â€“ AI-Powered Legal Information Platform** is proposed as a source-grounded sociotechnical system focused on consumer grievances under the Consumer Protection Act, 2019, supporting both English and Malayalam. The platform is structured into four core modules: the Legal Knowledge Base, Situation Assessment Engine, Document Simplifier, and Action and Guidance Engine. By combining legislative structure-aware chunking, Sentence-Transformer embeddings, and FAISS vector similarity search, the architecture retrieves contextually complete statutory provisions. It identifies missing dispute facts through targeted clarification bounded to three turns, validates citations against retrieved statutory metadata, and abstains from unsupported claims when evidence is insufficient.

The project investigates whether structure-aware retrieval and interactive clarification measurably enhance legal guidance quality over standard Retrieval-Augmented Generation (RAG) pipelines. The planned Phase II evaluation formulates an empirical protocol testing two hypotheses across controlled baselines B0â€“B3 and a matched-facts control over a frozen benchmark of 80 consumer scenarios, evaluated via blinded expert scoring and confidence intervals. This Phase I report establishes the formal problem definition, a comparative literature review of foundational publications, a study of existing platforms, the complete architectural blueprint, and the experimental methodology. Quantitative performance improvements are not claimed at this design stage. Neethi Mitra is engineered to provide accessible, verifiable procedural guidance and evidence checklists, serving strictly as an educational decision-support tool rather than a substitute for professional legal counsel.

**Keywords:** Legal information, Retrieval-augmented generation, Consumer Protection Act 2019, Structure-aware chunking, Fact-slot clarification, Citation checking, Malayalam, Document simplification

---

## CONTENTS *(Cleaned)*

* Abstract â€” i
* List of Figures â€” v
* List of Tables â€” vi
* List of Abbreviations â€” vii
* **1 Introduction** â€” 1
  * 1.1 Background â€” 1
  * 1.2 Relevance â€” 2 (1.2.1 Relevance to SDG Goals â€” 3)
* **2 Problem Identification and Objectives** â€” 4
  * 2.1 System Study â€” 4
  * 2.2 Problem Definition â€” 4 (2.2.1 Research Question and Hypotheses â€” 5)
  * 2.3 Objectives of the Project â€” 5
  * 2.4 Scope and Applications â€” 6
* **3 Literature Review and System Study** â€” 8
  * 3.1â€“3.8 Reviewed Papers [1]â€“[8] â€” 9â€“21
  * 3.9 Literature Review Summary â€” 21
  * 3.10 Existing System Study (Nyaya Setu, NCH, e-Jagriti, AskCAB, NyaySahay) â€” 24â€“32
* **4 Problem Analysis and Design Methodology** â€” 33
  * 4.1 High Level Design â€” 33
  * 4.2 Modules Proposed (Modules 1â€“4) â€” 34â€“40
  * 4.3 Algorithms / Technologies Proposed â€” 41
  * 4.4 Worked Example: A Defective Online Purchase â€” 42
  * 4.5 Evaluation Design â€” 43
  * 4.6 Feasibility Study â€” 45
  * 4.7 System Requirements â€” 46
* **5 Project Planning and Scheduling** â€” 48
  * 5.1 Project Plan â€” 48
  * 5.2 Task Allocation â€” 50
* **6 Conclusion** â€” 51
* **7 Scope of future study** â€” 52
* **References** â€” 53

---

## CHAPTER 4: ARCHITECTURE & MODULE FLOWCHARTS *(Replaced OCR with Clean Text Flowcharts)*

*(Note: Chapters 1â€“3, Sections 4.3â€“4.7, and Chapters 5â€“7 remain unchanged from your original report, except that noisy UI screenshot OCR blocks for Figures 3.1â€“3.5 and the garbled Gantt chart OCR block for Figure 5.1 are omitted because the surrounding text and Table 5.1 already contain all factual data.)*

### Figure 4.1: High-Level Design (HLD) of Neethi Mitra

```text
+-----------------------+    (1)    +-----------------------+
|        Citizen        |---------->|     Web interface     |
|    Query or upload    |    (10)   |    Simple web UI,     |
|  English / Malayalam  |<----------|     calls FastAPI     |
+-----------------------+           +-----------+-----------+
                                                | (2)   ^ (9)
                                                v       |
                        +-----------------------+-------+-----------------------+
                        |               Language layer (back end)               |
                        |         Queries, answers and uploads: ml <-> en       |
                        +-----+----+---------------+----+---------------+----+--+
                              |    ^               |    ^               |    ^
                          (3) |    |           (8) |    |               |    |
                              v    |               |    |               v    |
+-----------------+     +-----+----+----+     +----+----+-------+     +-+----+----------+
| Knowledge base  |     |  Assessment   |     | Guidance engine |     | Doc simplifier  |
|Official sources,|     |  Issue, fact  |     |   Evidence      |     |Clause explan.,  |
|versioned regist.|     |  slots, up to |     |  validation,    |     |source excerpts  |
+--------+--------+     |  3 questions  |     | citations and   |     +--+--------+---+-+
         |              +-------+-------+     | safe abstention |        ^        ^   ^
         |                      | (4)         +----+-------+----+        |        |   |
         |                      v                  ^   |   ^             |        |   |
         |        +-------------+------------+     |   |   |  (6)   (7)  |        |   |
         |        |Structure-aware retrieval |-----+   |   +===>+===+===>+        |   |
         |        |Sentence-Transformer+FAISS|  (5)    |   |    v   |    |        |   |
         |        +----+----------------+----+         |   |  +-+---+----+--+     |   |
         |             ^                ^              |   |  |   LLM API   |<====+   |
         |             |                |              |   |  | One version |         |
         |             v                v              v   |  |   -ed model |         |
         |  +----------+----------------+--------------+---+  +-------------+         |
         +->|           Versioned corpus store             |                          |
            | +---------------+ +------------+ +---------+ |  +---------------------+ |
            | |Source register| |FAISS index | |Metadata | |  |   Temporary store   | |
            | |URL, date, hash| |  Section   | |Authority| |  | Uploaded text only  |<+
            | |               | |   chunks   | | version | |  |  Deleted after use  |
            | +---------------+ +------------+ +---------+ |  |    Never indexed    |
            +----------------------------------------------+  +---------------------+

Flow Summary (Steps 1â€“10):
  1. Citizen -> Web interface
  2. Web interface -> Language layer (back end)
  3. Language layer (back end) -> Assessment
  4. Assessment -> Structure-aware retrieval
  5. Structure-aware retrieval -> Guidance engine
  6. Guidance engine ==> LLM API
  7. LLM API ==> Guidance engine
  8. Guidance engine -> Language layer (back end)
  9. Language layer (back end) -> Web interface
 10. Web interface -> Citizen

Legend:
  --->  Data flow
  <-->  Storage read / write (dashed green in diagram)
  <==>  LLM API call (dashed red in diagram)
```

### Figure 4.2: Module 1 â€“ Legal Knowledge Base

```text
+---------------------------+     +---------------------------+
|     Statutory sources     |     |    Procedural sources     |
|    CPA 2019 and rules     |     |  NCH, e-Jagriti, Kerala   |
+-------------+-------------+     +-------------+-------------+
              |                                 |
              +----------------+----------------+
                               v
+-------------------------------------------------------------+     +---------------------------+
|                           Collect                           |<--->|      Source register      |
|            Official repositories only; hash each file       |     |            URL            |
+------------------------------+------------------------------+     |         Authority         |
                               v                                    |       Jurisdiction        |
+-------------------------------------------------------------+     |      Effective date       |
|                       Parse and clean                       |     |      Retrieval date       |
|             PyMuPDF text; strip headers, footers            |     |   Hash, review status     |
+------------------------------+------------------------------+     +-------------+-------------+
                               |                                                  ^
              +----------------+----------------+                                 |
              v                                 v                                 |
+---------------------------+     +---------------------------+                   |
|      Structure-aware      |     |    Fixed-size baseline    |                   |
|   Act, section, clause;   |     |  500 tokens, 50 overlap   |                   |
| provisos stay with parent |     |   for comparison only     |                   |
+-------------+-------------+     +-------------+-------------+                   |
              |                                 |                                 |
              +----------------+----------------+                                 |
                               v                                                  |
+-------------------------------------------------------------+                   |
|                       Attach metadata                       |                   |
|            Source ID, section, jurisdiction, version        |                   |
+------------------------------+------------------------------+                   |
                               v                                                  |
+-------------------------------------------------------------+                   |
|                         Review gate                         |<------------------+
|                Reviewer approves before indexing            |  (Register read/write)
+------------------------------+------------------------------+
                               v
+-------------------------------------------------------------+
|                        Embed chunks                         |
|           Sentence-Transformer, approved chunks only        |
+------------------------------+------------------------------+
                               v
+-------------------------------------------------------------+     +---------------------------+
|              FAISS index + metadata sidecar                 |---->|    Retrieval pipeline     |
|                Snapshot frozen before testing               |     |     Used at query time    |
+-------------------------------------------------------------+     +---------------------------+

Legend:
  --->  Data flow
  <-->  Register read / write (dashed green in diagram)
  <==>  LLM API call (dashed red in diagram)
```

### Figure 4.3: Module 2 â€“ Situation Assessment

```text
      +-------------------------------------------------------+
  +-->|                     User message                      |
  |   |             English, from Language layer              |
  |   +---------------------------+---------------------------+
  |                               v
  |   +-------------------------------------------------------+     +---------------------------+
  |   |                   Issue classifier                    |---->|         Fallback          |
  |   |             Consumer complaint or other               |     |     Issue not covered     |
  |   +---------------------------+---------------------------+     +---------------------------+
  |                               v
  |   +-------------------------------------------------------+     +---------------------------+
  |   |                    Fact extractor                     |<--->|    Session fact record    |
  |   |            Stated facts only; no inference            |     |   Confirmed facts kept    |
  |   +---------------------------+---------------------------+     |  Corrections replace old  |
  |                               v                                 |   New issue, new record   |
  |   +-------------------------------------------------------+     | Missing, uncertain marked |
  |   |                   Sufficiency check                   |<--->+---------------------------+
  |   |            Required slots filled? Turns left?         |      (Session record read/write)
  |   +--------+------------------+------------------+--------+
  |            |                  |                  |
  |            v                  v                  v
  |   +-----------------+ +---------------+ +-----------------+
  |   |  Ask question   | |  Send query   | |    Mark gaps    |
  |   | Issue-specific  | | Enough facts: | |  3 turns used:  |
  |   |  slot question  | |  build query  | |flag missing fact|
  |   +-----------------+ +-------+-------+ +-----------------+
  |                               |
  |                               v
  |   +-------------------------------------------------------+     +---------------------------+
  +---|             Clarified query (structured)              |---->|    Retrieval pipeline     |
      |   Issue, known / missing / uncertain facts, turns     |     |   Then guidance engine    |
      +-------------------------------------------------------+     +---------------------------+

Legend:
  --->  Data flow
  <-->  Session record read / write (dashed green in diagram)
```

### Figure 4.4: Module 3 â€“ Action and Guidance Engine

```text
+---------------------------+     +---------------------------+
|      Clarified query      |     |     Relevant passages     |
|    Facts, missing flags   |     |       With metadata       |
+-------------+-------------+     +-------------+-------------+
              |                                 |
              +----------------+----------------+
                               v
+-------------------------------------------------------------+
|                       Evidence check                        |
|               Enough support for the issue?                 |
+------------------------------+------------------------------+
                               v
+-------------------------------------------------------------+     +---------------------------+
|                       Prompt builder                        |<----|    Procedure templates    |
|        Facts, passages, template, output schema             |     |      JSON, per issue      |
+------------------------------+------------------------------+     +---------------------------+
                               v
+-------------------------------------------------------------+     +---------------------------+
|                       Generate draft                        |<===>|          LLM API          |
|         Steps, checklist; each claim has source IDs         |     |    One versioned model    |
+------------------------------+------------------------------+     +---------------------------+
                               v
+-------------------------------------------------------------+     +---------------------------+
|                       Citation checks                       |<--->|      Source register      |
|          1 Cited source exists in register                  |     |    Source IDs, versions   |
|          2 Excerpt, jurisdiction, version linked            |     |     Reviewed snapshot     |
|          3 Support screening                                |     +---------------------------+
+--------------+-------------------------------+--------------+      (Register read)
               |                               |
               v                               v
+-----------------------------+ +-----------------------------+
|     Qualified / abstain     | |        Final answer         |
|  Weak evidence or failed    | |     Steps, checklist,       |
|           checks            | |      source citations       |
+--------------+--------------+ +--------------+--------------+
               |                               |
               +---------------+---------------+
                               v
+-------------------------------------------------------------+
|               English answer with source IDs                |
|                To Language layer, then user                 |
+-------------------------------------------------------------+

Legend:
  --->  Data flow
  <-->  Register read (dashed green in diagram)
  <==>  LLM API call (dashed red in diagram)
```

### Figure 4.5: Module 4 â€“ Document Simplifier

```text
+-------------------------------------------------------------+
|                        Uploaded PDF                         |
|                     From Web Interface                      |
+------------------------------+------------------------------+
                               v
+-------------------------------------------------------------+
|                         Upload gate                         |
|              Digital PDF only; API-use notice               |
+------------------------------+------------------------------+
                               v
+-------------------------------------------------------------+     +---------------------------+
|                      Extract and check                      |---->|        Reject file        |
|               PyMuPDF; reject garbled text                  |     |   Garbled or empty text   |
+------------------------------+------------------------------+     +---------------------------+
                               v
+-------------------------------------------------------------+
|                       Language check                        |
|                 Malayalam or English text?                  |
+--------------+-------------------------------+--------------+
               |                               |
               v                               v
+-----------------------------+ +-----------------------------+     +---------------------------+
|      Skip translation       | |    Translate to English     |<----|      Language layer       |
|   English text: use as is   | |     Malayalam text only     |     |   Back-end translation    |
+--------------+--------------+ +--------------+--------------+     +---------------------------+
               |                               |
               +---------------+---------------+
                               v
+-------------------------------------------------------------+     +---------------------------+
|                       Clause splitter                       |<--->|      Temporary store      |
|          Clause IDs; keep original excerpts                 |     | Ephemeral; never indexed  |
+------------------------------+------------------------------+     +-------------+-------------+
                               v                                                  ^
+-------------------------------------------------------------+     +-------------+-------------+
|                       Explain clause                        |<===>|          LLM API          |
|             Plain language; text is data only               |     |    One versioned model    |
+------------------------------+------------------------------+     +---------------------------+
                               v                                                  |
+-------------------------------------------------------------+                   |
|                        Meaning check                        |                   |
|                Parties, dates, amounts kept?                |                   |
+--------------+-------------------------------+--------------+                   |
               |                               |                                  |
               v                               v                                  |
+-----------------------------+ +-----------------------------+                   |
|      Side-by-side view      | |        Grounded Q&A         |                   |
|    Excerpt + explanation    | |     Uploaded text only      |                   |
+--------------+--------------+ +--------------+--------------+                   |
               |                               |                                  |
               +---------------+---------------+                                  |
                               v                                                  |
+-------------------------------------------------------------+                   |
|                  Output to Language layer                   |                   |
|              Malayalam only; English skips                  |                   |
+------------------------------+------------------------------+                   |
                               v                                                  |
+-------------------------------------------------------------+                   |
|                       Delete document                       |<------------------+
|              Explicit deletion; minimal log                 |  (Store read/write)
+-------------------------------------------------------------+

Legend:
  --->  Data flow
  <-->  Store read / write (dashed green in diagram)
  <==>  LLM API call (dashed red in diagram)
```

---

## REFERENCES *(PDF [1]â€“[18], Verified)*

* **[1]** S. Gupta, V. Agrawal, Y. Negi, S. Karunanithi, and A. Balakrishnan, â€œReducing Hallucinations in Legal AI: A Retrieval-Augmented Generation-Based Model for Accurate Legal Guidance,â€ *IEEE Access*, vol. 14, pp. 44451â€“44463, 2026, doi: 10.1109/ACCESS.2026.3675624.
* **[2]** W. Zhang, H. Shen, T. Lei, Q. Wang, D. Peng, and X. Wang, â€œGLQA: A Generation-Based Method for Legal Question Answering,â€ in *Proc. Int. Joint Conf. Neural Networks (IJCNN)*, 2023, pp. 1â€“8, doi: 10.1109/IJCNN54540.2023.10191483.
* **[3]** A. Fadillah, N. Athahirah, and K.-T. Lai, â€œChunking Strategy for Retrieval Augmented Generation in Regulation Documents,â€ in *Proc. IEEE Int. Conf. Consumer Electronics â€“ Taiwan (ICCE-Taiwan)*, 2024, doi: 10.1109/ICCE-Taiwan62264.2024.10674113.
* **[4]** V. Vinayak and J. C., â€œConsumer Complaints Classification Using Deep Learning & Word Embedding Models,â€ in *Proc. IEEE Int. Conf. Computing, Communication and Networking Technologies (ICCCNT)*, 2023, doi: 10.1109/ICCCNT56998.2023.10307286.
* **[5]** C. Christopher, S. R., T. K. Selvi, S. Pandi, R. Meena, and N. Venkatachalam, â€œAI-Based Legal Support System for Empowering Consumer Justice,â€ in *Proc. IEEE IITCEE*, 2026, doi: 10.1109/IITCEE67948.2026.11394311.
* **[6]** K. Harikrishnan, M. Malathi, and K. B. Sundharakumar, â€œTopic-Driven Contractual Language Understanding and Summarization: An Integrated Approach for Simplifying Legal Documents,â€ in *Proc. IEEE 4th Int. Conf. Intelligent Technologies (CONIT)*, 2024, pp. 1â€“6, doi: 10.1109/CONIT61985.2024.10627025.
* **[7]** F. Mubeen, A. Mehdi, Md. A. Haque, M. Z. M. Nomani, and N. S. Uddin, â€œRedefining legal access: a RAG-based AI system for Indian law,â€ *Human-Intelligent Systems Integration*, vol. 7, no. 1, pp. 87â€“98, 2025, doi: 10.1007/s42454-025-00086-8.
* **[8]** S. Ganatra *et al.*, â€œGrahak-Nyay: Consumer Grievance Redressal through Large Language Models,â€ in *Proc. 1st Workshop on NLP for Empowering Justice (JUST-NLP 2025)*, 2025, pp. 53â€“72, doi: 10.18653/v1/2025.justnlp-main.7.
* **[9]** Press Information Bureau (MeitY), â€œAnnouncement of Nyaya Setu and mascot DISHIKA at the DISHA programme,â€ Mar. 31, 2026. [Online]. Available: `https://www.pib.gov.in/PressReleasePage.aspx?PRID=2247310`
* **[10]** Department of Consumer Affairs, Government of India, â€œNational Consumer Helpline.â€ [Online]. Available: `https://consumerhelpline.gov.in/`
* **[11]** Department of Consumer Affairs, Government of India, â€œe-Jagriti platform.â€ [Online]. Available: `https://e-jagriti.gov.in/`
* **[12]** India Code, official statutory repository. [Online]. Available: `https://www.indiacode.nic.in/`
* **[13]** Legislative Department, Ministry of Law and Justice, Government of India. [Online]. Available: `https://legislative.gov.in/`
* **[14]** Kerala State Consumer Disputes Redressal Commission, Civil Supplies Department, Government of Kerala. [Online]. Available: `https://civilsupplieskerala.gov.in/index.php/content/index/cdrc`
* **[15]** AskCAB. [Online]. Available: `https://askcab.in/`
* **[16]** NyaySahay (Bharat Nyay Sahay). [Online]. Available: `https://nyaysahay.in/`
* **[17]** United Nations, â€œThe 17 Sustainable Development Goals.â€ [Online]. Available: `https://sdgs.un.org/goals`
* **[18]** Department of Justice, Ministry of Law and Justice, Government of India, â€œNyaya Setu â€“ Legal Assistant / Tele-Law Portal.â€ [Online]. Available: `https://nyayasetu.doj.gov.in/`
