### Department of Computer Science and Engineering **PROJECT PHASE I** 

S7 B.Tech (2023 – '27 Batch) 

## **NEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORM** 



TIST _<sup>Toc H</sup> INSTITUTE OF SCIENCE & TECHNOLOGY Arakkunnam P.O | Mulanthuruthy | Ernakulam | Kerala 682313 

**_Project Team:_ Mohammed Ziyan P M (TOC23CS088) Rohith Raj (TOC23CS099) Sahishnu Sathyarthy     (TOC23CS102) Sanjay Sudheer (TOC23CS105)** **_Project Guide:_ Dr. N Vishwanath** 

N3A 

SUD 

NAAC 

Certified Institution 

Approved by AICTE Affileted to APIKTU Sect 2(t) of UKGC Act 

Toc HKochi 

A MEETING PLACE FOR INNOVATIVE MINDS 

#### **CONTENTS** 

**01** 

**PROBLEM & POSITIONING** 

- **SYSTEM ARCHITECTURE & CORPUS** 

- **03** 

- **EVALUATION DESIGN** 

- **05** 

- **FEASIBILITY & OUTCOMES** 

- **07** 

**RESEARCH QUESTION & OBJECTIVES 02** 

**METHODOLOGY 04** 

**IMPLEMENTATION PLAN 06** 

**CONCLUSION & APPENDICES 08** 

2 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **THE RESEARCH PROBLEM** 

**A useful answer must connect the citizen’s facts to verifiable sources and an appropriate procedure.** 

###### **01 Consumer complaints** 

###### **02 Missing facts** 

This proposal studies defective products, refunds and service deficiencies as the first domain. 

A vague question may omit facts that change the relevant guidance. 

###### **03 Unverified fluency** 

###### **04 Incomplete procedure** 

Fluent text alone does not establish source support. 

Guidance must cover the steps, evidence and authority the citizen needs. Context: [1], [7], [8]. 

3 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **LITERATURE INFORMS THE DESIGN** 

|**Research Strand**|**Relevant Work**|**Design Implication**|
|---|---|---|
|**Grounded legal Q&A**|Gupta et al. [1], GLQA [2], LegalEase [7]|Evaluate source support and retrieval separately.|
|**Document structure**|Fadillah et al. [3]|Compare section-aware and fixed-size chunking.|
|**Chatbots and simplification**|Chauhan et al. [4], LAWBOT [5], Harikrishnan et al. [6]|Separate dialogue, retrieval and clause explanation.|
|**Consumer-grievance RAG**|Grahak-Nyay [8] · arXiv preprint|Consumer legal chat already has a close precedent.|



###### **NOTE** 

- Eight selected works (2023–2026) connect legal retrieval, interaction and document explanation. 

- Study details appear in Appendix A. Scores from different papers are not compared. 

4 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **RESEARCH POSITIONING: A CONTROLLED STUDY** 

###### **ESTABLISHED PRIOR WORK** 

- Legal RAG, multilingual assistance and consumer-grievance chatbots already exist [1], [7], [8]. 

###### **PROPOSED INVESTIGATION** 

- Isolate the effects of statutory structure and missing-fact clarification on the same consumer scenarios. 

###### **PRACTICAL CONTRIBUTION** 

- Aims to deliver an inspectable source register, a reviewed scenario set and a prototype with traceable English output and a reviewed Malayalam subset. 

- **Note:** Our contribution is a controlled comparison on shared consumer scenarios, delivered as an applied B.Tech project. 

5 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **RESEARCH QUESTION & HYPOTHESES** 

###### **RESEARCH QUESTION** 

- Does structure-aware retrieval with targeted clarification improve source-supported procedural answers over basic RAG? 

###### **H1 · RETRIEVAL** 

- Preserving section boundaries improves retrieval relevance relative to fixed-size chunks. 

###### **H2 · CLARIFICATION** 

- Collecting missing procedural facts improves completeness without increasing unsupported claims. 

- **Note:** Both hypotheses will be tested in Phase II on a frozen 80-scenario set (Appendix C). 

6 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **OBJECTIVES & VERIFIABLE DELIVERABLES** 

|**Objective**|**Deliverable**|**Evidence**|
|---|---|---|
|**Build a traceable corpus**|Versioned official-source register and section-linked chunks|Extraction and metadata audit|
|**Implement reliable interaction**|Fact-slot clarification, retrieval and evidence-linked guidance|Logged end-to-end scenarios|
|**Explain selected documents**|Clause explanations beside original excerpts|Meaning-preservation review|
|**Test the design**|Controlled baselines and Malayalam subset|Frozen test set and scored outputs|



7 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **A MANAGEABLE IMPLEMENTATION SCOPE** 



<!-- Start of picture text -->
Core Prototype Controlled Extension Future Domains<br>Defective products, refunds and service<br>English–Malayalam output on a reviewed subset Cybercrime and online fraud<br>deficiencies<br>Clarification, retrieval, citations and procedure  Document explanation for permitted consumer<br>Road accidents and property matters<br>checklists notices and agreements<br>Official sources and an explicit coverage register Scanned-document OCR after digital-PDF validation Broader statutory and state coverage<br><!-- End of picture text -->

###### **NOTE** 

- Consumer complaints will be the first end-to-end implementation domain. 

- Initial jurisdiction: Indian central consumer framework and Kerala service information, to be reviewed before indexing. Uncovered issues trigger a fallback. 

8 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **PROPOSED SYSTEM ARCHITECTURE** 

The query path uses a curated official-source corpus. Uploaded documents follow a separate, temporary path (extract, explain clauses, show excerpts, delete) and never enter the retrieval index. 

###### **User Query** 

###### **→ Issue + Fact Slots** 

###### **→ Retrieve Evidence** 

###### **→ Generate + Check** 

The citizen describes a consumer problem in English or Malayalam. 

Classify the issue, record known and missing facts, and clarify missing facts in up to three turns. 

Retrieve evidence from the versioned official-source corpus with the matching procedure template. 

Produce a source-linked answer with citation checks. Inadequate evidence gives a qualified response or abstention. 

9 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **CORPUS DESIGN & LEGAL-SOURCE MANAGEMENT** 

###### **STATUTORY SOURCES** 

- Relevant provisions of the Consumer Protection Act, 2019 and applicable rules from official repositories [12], [13]. 

###### **PROCEDURAL SOURCES** 

- Department of Consumer Affairs, National Consumer Helpline and e-Jagriti instructions [10], [11], plus Kerala State Commission information [14]. 

###### **COVERAGE AND VERSIONING** 

- Store source URL, authority, jurisdiction, effective date where available, retrieval date, hash and review status. 

- **Note:** A reviewed snapshot of the corpus is frozen before testing. 

10 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **STRUCTURE-AWARE RETRIEVAL** 

###### **Fixed-Size Baseline Structure-Aware Variant** 

|**Split at 500 tokens with 50-token overlap.**|Split by Act, section and clause boundaries.|
|---|---|
|**Retain source metadata for a fair comparison.**|Keep provisos and exceptions with the parent provision where feasible.|
|**Retrieve under the same 2,500-token evidence budget.**|For long sections, create linked child chunks and recover parent context.|
|**Measure relevance using labelled evidence spans.**|Check cross-references and include linked context when required.|



###### **NOTE** 

- Preserve section identity while keeping the retrieval budget comparable across baselines. 

- Budget counted with the generator’s tokenizer for both variants. Tune chunk size and top-k on development data, then freeze. Motivation: [3]. 

11 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **TARGETED CLARIFICATION WITH A STOPPING RULE** 

###### **EXTRACT ONLY STATED FACTS** 

- Classify the issue and record known, missing and uncertain facts. Do not infer transaction details. 

###### **ASK A RELEVANT QUESTION** 

- Use issue-specific slots such as product/service, transaction date, seller response and desired remedy. 

###### **STOP AFTER THREE TURNS** 

- When enough facts are available, retrieve. If essential facts remain missing, qualify the response or abstain. 

- **Note:** Session state retains user-confirmed facts. Corrections replace earlier values. A new issue starts a new fact record. 

12 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **CITATION CHECKING: THREE DISTINCT LAYERS** 



<!-- Start of picture text -->
Layer Implementation What It Establishes<br>1 · Citation existence Check source IDs and section identifiers against the register. The cited provision exists in the indexed snapshot.<br>2 · Traceability and currency Link each claim to an excerpt, jurisdiction and reviewed version. The user can inspect the evidence and its date.<br>Apply support screening, then assess with reviewed human<br>3 · Claim support Whether the excerpt actually supports the statement.<br>labels.<br><!-- End of picture text -->

###### **NOTE** 

- Layer 3 relies on human labels, because a similarity score or a valid section number does not by itself show support. 

13 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **WORKED EXAMPLE: A DEFECTIVE ONLINE PURCHASE** 

|**Stage**|**Illustrative Interaction**|
|---|---|
|**Initial query**|“The product I ordered online is defective. What can I do?”|
|**Clarification**|“When did you receive it, and what response have you received from the seller?”|
|**Updated facts**|The user supplies the date and seller response. Unknown facts remain marked as unknown.|
|**Proposed output**|A source-linked explanation, applicable procedure options and a reviewed evidence checklist.|



###### **NOTE** 

- Illustrative design example showing the intended workflow, not a system output. 

- Checklist candidates: invoice, order record, defect evidence and correspondence. Exact guidance depends on reviewed sources and facts. 

14 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **DOCUMENT SIMPLIFICATION WITH MEANING CHECKS** 

###### **INPUT AND EXTRACTION** 

- Accept permitted digital PDFs first. Add OCR only after extraction checks and a small scanned-document pilot. 

###### **CLAUSE-LEVEL EXPLANATION** 

- Show the original excerpt next to the explanation. Preserve parties, dates, amounts, obligations and exceptions. 

###### **EVALUATION** 

- Use 12 permitted or synthetic documents: 4 development and 8 held-out. Audit omissions, contradictions and readability. 

- **Note:** Document Q&A is grounded in the uploaded text. Legal validity and outcome prediction remain outside the task. Related work: [6]. 

15 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **ENGLISH–MALAYALAM ACCESS** 

###### **INITIAL LANGUAGE ROUTE** 

- Translate Malayalam queries into English for retrieval. Preserve names, dates, amounts and the original query. 

###### **EVIDENCE-LINKED OUTPUT** 

- Generate an English evidence-grounded answer, then a Malayalam rendering with the same source identifiers. 

###### **SEPARATE HUMAN REVIEW** 

- A bilingual reviewer checks a 20-scenario test subset for meaning, terminology and procedural consistency. 

- **Note:** The 20 Malayalam scenarios are paired translations of held-out English cases, not 20 additional independent test cases. 

16 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **CONTROLLED BASELINE COMPARISONS** 

|**Variant**|**Retrieval**|**Clarification**|**Purpose**|
|---|---|---|---|
|**B0 · No retrieval**|None|None|Secondary grounding reference|
|**B1 · Basic RAG**|Fixed-size chunks|None|Core baseline|
|**B2 · Structure-aware RAG**|Section-linked chunks|None|B2 vs B1 tests H1|
|**B3 · Proposed workflow**|Same as B2|Up to 3 turns|B3 vs B2 tests H2|
|**B2 + matched facts**|Same as B2|B3’s final facts given|Separates facts from dialogue|



###### **NOTE** 

- All core variants use the same corpus snapshot, model, templates, generation settings and evidence budget. 

- Evaluated on a frozen 80-scenario set (Appendix C). H2 uses its 30 incomplete-fact test cases; user replies follow a fixed script. 

17 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **METRICS THAT ANSWER THE RESEARCH QUESTION** 

|**Dimension**|**Measure**|**Evaluation Unit**|
|---|---|---|
|**Retrieval**|Evidence recall within a 2,500-token budget|Relevant section or procedure span|
|**Answer grounding**|Supported-claim rate and citation validity|Each checkable factual / procedural claim|
|**Procedure quality**|Required-step coverage and critical-error count|Reviewed procedure checklist|
|**Fallback behaviour**|Correct abstention and unnecessary refusal|Answerable vs unanswerable scenario|
|**Practical use**|Median / p95 latency, cost and clarity rating|Full interaction and individual answer|



###### **NOTE** 

- Score all variants under one rubric. Track correct supported coverage so short answers or blanket refusals cannot inflate performance. 

18 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **IMPLEMENTATION & DATA HANDLING** 

|**Layer**|**Initial Implementation Choice**|**Design Requirement**|
|---|---|---|
|**Interface and API**|Simple web interface + Python FastAPI|Session facts, excerpt links and explicit uncertainty|
|**Parsing and retrieval**|PyMuPDF + Sentence-Transformer + FAISS|Metadata sidecar and inspectable evidence|
|**Generation and templates**|One versioned LLM API + Python + JSON templates|Stable output schema and traceable claims|
|**Temporary documents**|Ephemeral storage, explicit deletion and minimal logs|Treat uploaded text as data, never as instructions|



###### **NOTE** 

- Select the exact model after a small development pilot. Users are told about external API processing before any upload. 

19 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **PHASE II PLAN WITH ACCEPTANCE GATES** 

|**Weeks**|**Work Package**|**Acceptance Gate**|
|---|---|---|
|**1–2**|Freeze scope, corpus and development cases|Reviewed register; expert-approved gold labels|
|**3–4**|Implement B1 and B2; draft methodology chapter|Inspect evidence and tune on development cases|
|**5–6**|Add clarification, templates and citation checks; build document module in<br>parallel|End-to-end workflow, logged failures and excerpt display|
|**7**|Add Malayalam workflow and freeze configuration|Bilingual review of a sample; settings frozen|
|**8–9**|Run all variants; blinded scoring; error analysis|500 ratings with agreement; results chapter drafted|
|**10**|Protected buffer|Absorbs slippage; otherwise final review of report and demo|



###### **NOTE** 

- A ten-week sequence with report chapters drafted alongside each work package from Week 3. 

- Reviewers committed before Week 1. Weeks to be mapped onto S8 dates. Scanned OCR or another domain only after the core evaluation. 

20 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **TEAM ALLOCATION & INTEGRATION** 



<!-- Start of picture text -->
Team Member Module Lead Shared Verification<br>Mohammed Ziyan P M (TOC23CS088) Corpus, source register and evidence labels Extraction, metadata and citation audits<br>Rohith Raj (TOC23CS099) Backend, chunking and retrieval variants Retrieval experiments and run logging<br>Sahishnu Sathyarthy (TOC23CS102) Generation, clarification and session facts Prompt control, fallback and dialogue tests<br>Sanjay Sudheer (TOC23CS105) Interface and document simplification Malayalam workflow, latency and usability records<br><!-- End of picture text -->

###### **NOTE** 

- All members share integration and evaluation under the guidance of Dr. N Vishwanath. 

21 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **FEASIBILITY, RISKS & LIMITATIONS** 

|**Risk**|**Response**|**Limit on Conclusions**|
|---|---|---|
|**Incomplete or outdated sources**|Audit source versions and restrict coverage.|Answers apply to the reviewed snapshot only.|
|**Incorrect support or translation**|Review claims and bilingual examples.|No guarantee of legal correctness.|
|**API cost and response variability**|Measure a pilot, cap context and record versions.|No low-cost or real-time claim before measurement.|
|**Small benchmark / limited reviewers**|Use paired comparisons and disclose sampling.|Prototype evidence cannot establish population-wide<br>reliability.|



###### **NOTE** 

- Feasible as a scoped software prototype. Success depends on source quality, reviewer access and completion of the core workflow. 

22 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **PHASE I OUTCOMES & PHASE II DELIVERABLES** 

###### **PHASE I COMPLETED** 

- Problem definition, survey of eight works, system architecture, official-source identification and evaluation protocol. 

###### **PHASE II DELIVERABLES** 

- Consumer-domain prototype, versioned corpus, scenario benchmark, baseline outputs and error analysis. 

###### **PHASE II EVALUATION** 

- Report whether H1 and H2 hold, including failures and uncertainty. Retain negative findings. 

- **Note:** Phase I delivers the research design. Implementation and evaluation follow in Phase II. 

23 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **CONCLUSION** 

**Neethi Mitra will study how retrieval structure and targeted clarification affect evidence-linked consumer guidance.** 

###### **01 A Focused, Testable Question** 

###### **02 Official-Source Traceability** 

Tests whether structure-aware retrieval and targeted clarification improve source-supported procedural answers (H1, H2). 

A versioned official-source register with three-layer citation checking is designed to link each claim to its evidence. 

###### **03 Controlled Comparisons** 

###### **04 Bounded Extensions** 

Baselines B0–B3 and a matched-facts control are compared on a frozen 80-scenario set. 

Document explanation and Malayalam access receive separate, bounded evaluations. 

###### **CONCLUSION : Phase I delivers a focused and testable research design. Implementation and evaluation follow in Phase II.** 

24 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX A: REVIEW COVERAGE & EVIDENCE BOUNDARIES** 

###### **SELECTED LITERATURE** 

- Eight selected works (2023–2026) span legal Q&A, chunking, chatbots and document summarisation. 

###### **CLOSEST DOMAIN PRECEDENT** 

- Grahak-Nyay [8] addresses Indian consumer-grievance RAG. The cited arXiv version is a preprint. 

###### **REVIEW LIMITATIONS** 

- This is a focused design review, not a systematic review. Publication metadata and accessible abstracts support the synthesis. 

- **Note:** A capability a paper does not report is treated as unreported, not absent. 

25 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX A: LITERATURE — RETRIEVAL & Q&A** 

|**Study**|**Focus**|**Use in This Proposal**|
|---|---|---|
|**Gupta et al. [1], IEEE Access, 2026**|Retrieval-augmented Indian legal guidance|Motivates testing unsupported claims and citation support.|
|**Zhang et al. [2], IJCNN, 2023**|Generation-based legal question answering|Provides a retrieval-and-generation precedent.|
|**Fadillah et al. [3], ICCE-Taiwan, 2024**|Chunking regulatory documents for RAG|Motivates a controlled chunking comparison.|
|**Mubeen et al. [7], Springer, 2025**|Indian-law RAG with multilingual access|Establishes a close legal-information precedent.|



###### **NOTE** 

- These studies use different corpora and evaluations, so their scores are not ranked against each other. 

26 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX A: LITERATURE — INTERACTION & DOCUMENTS** 

|**Study**|**Focus**|**Use in This Proposal**|
|---|---|---|
|**Chauhan et al. [4], APCIT, 2024**|Legal chatbot for user support|Context for conventional conversational support.|
|**LAWBOT [5], I2CT, 2024**|Indian legal chatbot, case documents and lawyer search|Context for modular Indian legal assistance.|
|**Harikrishnan et al. [6], CONIT, 2024**|Legal-contract simplification and summarisation|Motivates a separately evaluated explanation module.|
|**Ganatra et al. [8], arXiv preprint, 2025**|Consumer-grievance RAG with domain evaluation|Closest domain precedent; our study evaluates these<br>choices through controlled comparisons.|



###### **NOTE** 

- The research contribution rests on controlled testing and traceable implementation, rather than a list of features. 

27 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX B: EXISTING SERVICES** 

|**System Category**|**What Can Be Established**|**Comparison Rule**|
|---|---|---|
|**Nyaya Setu [9]**|Officially announced multilingual legal assistant.|Unreported features remain unverified.|
|**Consumer Helpline [10]**|Official consumer-grievance service and procedural<br>source.|Use as an official referral and source, not a model<br>baseline.|
|**Commercial legal / general AI tools**|Features depend on version and configuration.|Compare only documented or tested capabilities.|
|**Neethi Mitra**|Proposed academic prototype with a bounded corpus.|Assess the frozen implementation against controlled<br>variants.|



###### **NOTE** 

- Public-service facts are to be confirmed against official sources before submission. A repeatable protocol is required before any external product performance comparison. 

28 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX C: A FROZEN EVALUATION SET** 

|**Scenario Type**|**Development**|**Held-out Test**|**Total**|
|---|---|---|---|
|**Clear, in-scope questions**|8|12|20|
|**Incomplete facts / follow-ups**|10|30|40|
|**Out-of-scope / insufficient evidence**|4|6|10|
|**Conflicting facts / misleading input**|3|7|10|
|**Total**|25|55|80|



###### **NOTE** 

- Planned benchmark: 80 consumer scenarios, grouped before assigning development and test partitions. 

- Incomplete-fact cases carry the most weight because they test H2. Scenario families stay in one partition; test cases never enter the index. 

29 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX C: GROUND TRUTH & REPRODUCIBILITY** 

###### **REFERENCE PREPARATION** 

- A legal-domain reviewer, committed before Phase II, approves the evidence spans, required steps and abstention labels. Expert approval is required. 

###### **INDEPENDENT SCORING** 

- Two reviewers score repeat 1, blinded: 220 core + 30 matched-facts outputs = 250 outputs, 500 ratings. Report agreement and adjudicate. 

###### **CONTROLLED EXECUTION** 

- Freeze prompts, versions and settings. Repeats 2–3 are scored automatically to measure run-to-run variation. 

- **Note:** If expert time is limited, trained student reviewers may score against expert-approved labels; legal expertise is still required for the labels. 

30 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX C: ANALYSIS PLAN & DECISION RULES** 

###### **PRIMARY OUTCOMES** 

- H1: evidence recall, B2 vs B1 on answerable held-out cases. H2: required-step coverage, B3 vs B2 on the 30 incomplete-fact cases. 

###### **TEST AND EFFECT SIZE** 

- Wilcoxon signed-rank test on per-scenario paired differences from repeat 1. Report the median paired difference with a 95% bootstrap CI. 

###### **UNSUPPORTED CLAIMS** 

- Report the change in unsupported claims with its 95% CI. A non-significant difference does not show no increase; if the CI is too wide, H2 is inconclusive. 

- **Note:** The unit of analysis is the scenario: three repeats of 30 H2 scenarios remain 30 independent observations, not 90. 

31 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **APPENDIX C: SCORING RUBRIC & FAILURE REPORTING** 

|**Measure**|**Operational Definition**|
|---|---|
|**Evidence recall**|Gold evidence units recovered within the first 2,500 retrieved tokens ÷ all gold units. Map chunks to stable evidence IDs.|
|**Supported-claim rate**|Supported claims ÷ checkable claims. If no claims, report N/A. Count omitted required claims separately.|
|**Step completeness**|Required applicable steps present ÷ all required applicable steps. Count wrong-order and critical errors.|
|**Abstention**|Report correct refusals on unanswerable cases and unnecessary refusals on answerable cases separately.|
|**Human quality rubric**|0 = incorrect / missing. 1 = partial. 2 = complete and supported. Mark critical errors separately.|



###### **NOTE** 

- Two independent reviewers score blinded outputs. Report agreement, adjudication rules, raw counts and scenario-level intervals. 

32 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **REFERENCES (1/2)** 

[1] S. Gupta, V. Agrawal, Y. Negi, S. Karunanithi, and A. Balakrishnan, "Reducing Hallucinations in Legal AI: A Retrieval-Augmented Generation-Based Model for Accurate Legal Guidance," IEEE Access, vol. 14, pp. 44451–44463, 2026, doi: 10.1109/ACCESS.2026.3675624. 

[2] W. Zhang, H. Shen, T. Lei, Q. Wang, D. Peng, and X. Wang, "GLQA: A Generation-Based Method for Legal Question Answering," in Proc. Int. Joint Conf. Neural Networks (IJCNN), 2023, pp. 1–8, doi: 10.1109/IJCNN54540.2023.10191483. 

[3] A. Fadillah, N. Athahirah, and K.-T. Lai, "Chunking Strategy for Retrieval Augmented Generation in Regulation Documents," in Proc. IEEE Int. Conf. Consumer Electronics – Taiwan (ICCE-Taiwan), 2024, doi: 10.1109/ICCE-Taiwan62264.2024.10674113. 

[4] D. Chauhan, M. Singh, A. Sharma, H. Narang, S. Vats, and V. Sharma, "Development of a Legal Chatbot for Comprehensive User Support," in Proc. Asia Pacific Conf. Innovation in Technology (APCIT), IEEE, 2024, doi: 10.1109/APCIT62007.2024.10673669. 

[5] Nikita, E. Srivastav, A. Patel, A. Singh, R. Sharma, D. P. Rana, and R. G. Mehta, "LAWBOT: A Smart User Indian Legal Chatbot Using Machine Learning Framework," in Proc. IEEE 9th Int. Conf. Convergence in Technology (I2CT), 2024, doi: 10.1109/I2CT61223.2024.10543337. 

[6] K. Harikrishnan, M. Malathi, and K. B. Sundharakumar, "Topic-Driven Contractual Language Understanding and Summarization: An Integrated Approach for Simplifying Legal Documents," in Proc. IEEE 4th Int. Conf. Intelligent Technologies (CONIT), 2024, pp. 1–6, doi: 10.1109/CONIT61985.2024.10627025. 

[7] F. Mubeen, A. Mehdi, Md. A. Haque, M. Z. M. Nomani, and N. S. Uddin, "Redefining legal access: a RAG-based AI system for Indian law," Human-Intelligent Systems Integration, vol. 7, no. 1, pp. 87–98, 2025, doi: 10.1007/s42454-025-00086-8. 

33 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

##### **REFERENCES (2/2)** 

[8] S. Ganatra et al., "Grahak-Nyay: Consumer Grievance Redressal through Large Language Models," arXiv preprint arXiv:2507.04854 [cs.CL], Jul. 2025, doi: 10.48550/arXiv.2507.04854. 

[9] Press Information Bureau (MeitY), announcement of Nyaya Setu and mascot DISHIKA at the DISHA programme, Mar. 31, 2026, https://www.pib.gov.in/PressReleasePage.aspx?PRID=2247310 

- [10] Department of Consumer Affairs, National Consumer Helpline, https://consumeraffairs.gov.in/pages/nch and https://consumerhelpline.gov.in/ 

- [11] Department of Consumer Affairs, e-Jagriti platform, https://e-jagriti.gov.in/ 

- [12] India Code, official statutory repository, https://www.indiacode.nic.in/ 

- [13] Legislative Department, Ministry of Law and Justice, https://legislative.gov.in/ 

- [14] Kerala State Consumer Disputes Redressal Commission, Civil Supplies Department, Govt. of Kerala, https://civilsupplieskerala.gov.in/index.php/content/index/cdrc Web references are to be re-verified and their access dates logged before submission. Specific provisions and pages are logged before indexing. 

34 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

**CSD415 PROJECT PHASE I  ·  DEPARTMENT OF COMPUTER SCIENCE & ENGINEERING** 

# **THANK YOU** 

**NEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORM** 

_Questions & Discussion_ 

**Project Team — S7 B.Tech CSE (2023–'27 Batch), Toc H Institute of Science & Technology** Mohammed Ziyan P M (TOC23CS088)   ·   Rohith Raj (TOC23CS099) Sahishnu Sathyarthy (TOC23CS102)   ·   Sanjay Sudheer (TOC23CS105) Project Guide: Dr. N Vishwanath 

35 / 35 

CSD415 PROJECT PHASE I  |  Dept. of CSE, TIST, Arakkunnam 

