# **NEETHI MITRA : AI-POWERED LEGAL INFORMATION**

# **PLATFORM**

A PROJECT DESIGN REPORT

submitted by

|**MOHAMMED ZIYAN P M**|**TOC23CS088**|
|---|---|
|**ROHITH RAJ**|**TOC23CS099**|
|**SAHISHNU SATHYARTHY**|**TOC23CS102**|
|**SANJAY SUDHEER**|**TOC23CS105**|



_to the APJ Abdul Kalam Technological University_

_in partial fulfillment of the requirements for the award of the Degree of_

#### **Bachelor of Technology**

in

#### **Computer Science & Engineering**



<!-- Start of picture text -->
TIST<br><!-- End of picture text -->

OCTOBER 2026

DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING

TIST Toc H _INSTITUTE OF SCIENCE & TECHNOLOGY

Arakkunnam P.O | Mulanthuruthy | Ernakulam | Kerala 682313

## **DEPARTMENT OF COMPUTER SCIENCE & ENGINEERING Toc H INSTITUTE OF SCIENCE AND TECHNOLOGY Arakkunnam, Ernakulam, Kerala â€“ 682 313**



<!-- Start of picture text -->
TIST<br><!-- End of picture text -->

## **CERTIFICATE**

This is to certify that the project design report entitled **â€œNEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORMâ€** submitted by **MOHAMMED ZIYAN P M (TOC23CS088)** , **ROHITH RAJ (TOC23CS099)** , **SAHISHNU SATHYARTHY (TOC23CS102)** and **SANJAY SUDHEER (TOC23CS105)** during the seventh semester, is a bona fide record of the project work carried out by them in partial fulfillment of the requirements for the award of B.Tech degree in Computer Science & Engineering of the APJ Abdul Kalam Technological University, under our guidance and supervision, during the academic year 2026 - â€™27. This report in any form has not been submitted to any other University or Institute for any purpose.

**Dr. N Vishwanath** (Project Guide) Professor, CSE TIST, Arakkunnam

**Dr. Sajith P J** (Project Coordinator) Associate Professor, CSE TIST, Arakkunnam

**Dr. Sreela Sreedhar** Professor and Head Dept.of CSE TIST, Arakkunnam

# **DECLARATION**

We hereby declare that the project design report â€˜NEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORMâ€™ submitted in partial fulfillment of the requirements for the award of degree of Bachelor of Technology in Computer Science & Engineering, of the APJ Abdul Kalam Technological University, Kerala, is a bonafide work done by us under the supervision of Dr. N Vishwanath, Professor, Dept.of CSE, Toc H Institute of Science and Technology. This submission represents our ideas in our own words and where ideas or words of others have been included, we have adequately and accurately cited and referenced the original sources. We also declare that we have adhered to ethics of academic honesty and integrity and have not misrepresented or fabricated any data or idea or fact or source in our submission. We understand that any violation of the above will be a cause for disciplinary action by the Institute and/or the University and can also evoke penal action from the sources which have thus not been properly cited or from whom proper permission has not been obtained. This report has not been previously formed the basis for the award of any degree, diploma or similar title of any other University.

Place: Arakkunnam Date:

MOHAMMED ZIYAN P M ROHITH RAJ SAHISHNU SATHYARTHY SANJAY SUDHEER

#### **VISION OF THE INSTITUTION**

To become a globally recognized institution that develops professionals with integrity who excel in their chosen domain making a positive impact in industry, research, business and society.

#### **MISSION OF THE INSTITUTION**

1. To provide the ambience necessary to achieve professional and technological excellence at the global level.

2. To undertake collaborative research that fosters new ideas for sustainable development.

3. To instill in our graduates ethical values and empathy for the needs of society.

#### **VISION OF CSE DEPARTMENT**

To acquire global excellence in the field of Computer Science and Engineering, nurturing in professionals, technical competence, innovative skills, professional ethics and social commitment.

#### **MISSION OF CSE DEPARTMENT**

1. To equip students with a strong foundation in the area of Computer Science and Engineering using effective teaching -learning practices.

2. To provide state-of-the-art infrastructure to suit academic, industry and research needs at the global level.

3. To engage students and faculty in interdisciplinary research that promotes innovative ideas for sustainable development.

4. To incorporate skill enhancement programmes for students and faculty to cope with the contemporary developments in technology.

5. To inculcate effective communication skills, professional ethics and social commitment among professionals through value added programs.

#### **PROGRAM EDUCATIONAL OBJECTIVES (PEO)**

Graduates of Computer Science & Engineering will

1. Evolve as globally competent computer professionals, researchers and entrepreneurs possessing collaborative and leadership skills, for developing innovative solutions in multidisciplinary domains.

2. Excel as socially committed computer engineers having mutual respect, effective communication skills, high ethical values and empathy for the needs of society.

3. Involve in lifelong learning to foster the sustainable development in the emerging areas of technology.

#### **KNOWLEDGE AND ATTITUDE PROFILE (WK)**

**WK1:** A systematic, theory-based understanding of the natural sciences applicable to the discipline and awareness of relevant social sciences.

**WK2:** Conceptually-based mathematics, numerical analysis, data analysis, statistics and formal aspects of computer and information science to support detailed analysis and modelling applicable to the discipline.

**WK3:** A systematic, theory-based formulation of engineering fundamentals required in the engineering discipline.

**WK4:** Engineering specialist knowledge that provides theoretical frameworks and bodies of knowledge for the accepted practice areas in the engineering discipline; much is at the forefront of the discipline.

**WK5:** Knowledge, including efficient resource use, environmental impacts, whole-life cost, re-use of resources, net zero carbon, and similar concepts, that supports engineering design and operations in a practice area.

**WK6:** Knowledge of engineering practice (technology) in the practice areas in the engineering discipline.

**WK7:** Knowledge of the role of engineering in society and identified issues in engineering practice in the discipline, such as the professional responsibility of an engineer to public safety and sustainable development.

**WK8:** Engagement with selected knowledge in the current research literature of the discipline, awareness of the power of critical thinking and creative approaches to evaluate emerging issues.

**WK9:** Ethics, inclusive behavior and conduct. Knowledge of professional ethics, responsibilities, and norms of engineering practice. Awareness of the need for diversity by reason of ethnicity, gender, age, physical ability etc. with mutual understanding and respect, and of inclusive attitudes.

#### **PROGRAM OUTCOMES (POs)**

**PO1: Engineering Knowledge:** Apply knowledge of mathematics, natural science, computing, engineering fundamentals and an engineering specialization as specified in WK1 to WK4 respectively to develop to the solution of complex engineering problems. **PO2: Problem Analysis:** Identify, formulate, review research literature and analyze complex engineering problems reaching substantiated conclusions with consideration for sustainable development. (WK1 to WK4)

**PO3: Design/Development of Solutions:** Design creative solutions for complex engineering problems and design/develop systems/components/processes to meet identified needs with consideration for the public health and safety, whole-life cost, net zero carbon, culture, society and environment as required. (WK5)

**PO4: Conduct Investigations of Complex Problems:** Conduct investigations of complex engineering problems using research-based knowledge including design of experiments, modelling, analysis and interpretation of data to provide valid conclusions. (WK8) **PO5: Engineering Tool Usage:** Create, select and apply appropriate techniques, resources

4

and modern engineering and IT tools, including prediction and modelling recognizing their limitations to solve complex engineering problems. (WK2 and WK6)

**PO6: The Engineer and The World:** Analyze and evaluate societal and environmental aspects while solving complex engineering problems for its impact on sustainability with reference to economy, health, safety, legal framework, culture and environment. (WK1, WK5, and WK7).

**PO7: Ethics:** Apply ethical principles and commit to professional ethics, human values, diversity and inclusion; adhere to national and international laws. (WK9)

**PO8: Individual and Collaborative Team work:** Function effectively as an individual, and as a member or leader in diverse/multi-disciplinary teams.

**PO9: Communication:** Communicate effectively and inclusively within the engineering community and society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations considering cultural, language, and learning differences.

**PO10: Project Management and Finance:** Apply knowledge and understanding of engineering management principles and economic decision-making and apply these to oneÂ´s own work, as a member and leader in a team, and to manage projects and in multidisciplinary environments.

**PO11: Life-Long Learning:** Recognize the need for, and have the preparation and ability for i) independent and life-long learning ii) adaptability to new and emerging technologies and iii) critical thinking in the broadest context of technological change. (WK8)

#### **PROGRAM SPECIFIC OUTCOMES (PSOs)**

Student of the Computer Science and Engineering program will:

**PSO1: Professional Skills:** Attain the ability to design and develop hardware and software based systems, evaluate and recognize potential risks and provide creative solutions.

**PSO2: Successful Career and Entrepreneurship:** Gain knowledge in diverse areas of Computer Science and experience an environment conducive in cultivating skills for successful career, entrepreneurship and higher studies.

5

#### **COURSE OUTCOMES (COs)**

After successful completion of the course, the students will be able to:

**CO1** : Identify solutions for real world problems by applying knowledge across domains. (Apply)

**CO2** : Build products, processes, or technologies for sustainable and socially relevant applications. (Create)

**CO3** : Develop the capability to function effectively as an individual and as a leader in diverse teams to comprehend and execute designated tasks. (Apply)

**CO4** : Organize tasks utilizing available resources within timelines, following ethical and professional norms. (Apply)

**CO5** : Examine technology/research gaps to propose innovative/creative solutions. (Analyze)

**CO6** : Organize technical and scientific findings effectively in written and oral forms. (Apply)

#### **MAPPING OF COs WITH POs and PSOs)**

|CO-<br>PO /<br>PSO|PO1|PO2|PO3|PO4|PO5|PO6|PO7|PO8|PO9|PO10|PO11|PSO1|PSO2|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|CO1|3|3|3|3|2|3|2|3|2|3|3|3|3|
|CO2|3|3|3|3|3|3|2|3|2|3|3|3|3|
|CO3|2|1|2|||||3|2|3|3|3|3|
|CO4|2|1|2|1|2||3|3|2|3|3|3|3|
|CO5|3|3|3|3||||3|2||3|3|3|
|CO6|3|1|3|1|2||2|3|3|2|3|3|3|



# **ACKNOWLEDGMENT**

We wish to record our indebtedness and thankfulness to all who helped us in preparing this Project Report titled NEETHI MITRA : AI-POWERED LEGAL INFORMATION PLATFORM and presenting it in a satisfactory way.

We would like to express our gratitude to the Management of Toc H Institute of Science & Technology for providing the necessary infrastructure, resources, and a conducive environment to successfully complete this project.

Our heartfelt thank you to Prof. (Dr.) Preethi Thekkath, Principal, Toc H Institute of Science and Technology for the steadfast support, guidance, and encouragement throughout the course of our studies.

We are also thankful to Dr. Sreela Sreedhar, Professor and Head, Dept.of CSE for fostering an academic environment that drives excellence, and for the constant encouragement to carry out this work.

We are especially thankful to our project guide, Dr. N Vishwanath, Professor, Dept.of CSE for the invaluable guidance, constructive suggestions, and insightful feedback provided throughout the various stages of this project and in the preparation of this report.

We would like to express our appreciation to our Project Co-ordinators, Dr. Sajith P J and Ms. Elsaba Jacob, for their valuable guidance and support, from the initial selection of the project topic through its development and completion.

We take this opportunity to thank all the faculty members and technical staff of Dept.of CSE for their assistance and cooperation during the course of this work. We are equally grateful to our family and friends for their encouragement, cooperation, and support.

# **ABSTRACT**

Citizens confronting consumer disputesâ€”such as defective goods, delayed refunds, and service deficienciesâ€”frequently face significant barriers due to complex statutory drafting and fragmented official portals like India Code, the National Consumer Helpline, and e-Jagriti. While general-purpose generative artificial intelligence models provide fluent conversational responses, they lack deterministic legal grounding and are prone to hallucinations and unsupported assertions. To address these challenges, **NEETHI MITRA â€“ AI-Powered Legal Information Platform** is proposed as a source-grounded sociotechnical system focused on consumer grievances under the Consumer Protection Act, 2019, supporting both English and Malayalam. The platform is structured into four core modules: the Legal Knowledge Base, Situation Assessment Engine, Document Simplifier, and Action and Guidance Engine. By combining legislative structure-aware chunking, Sentence-Transformer embeddings, and FAISS vector similarity search, the architecture retrieves contextually complete statutory provisions. It identifies missing dispute facts through targeted clarification bounded to three turns, validates citations against retrieved statutory metadata, and abstains from unsupported claims when evidence is insufficient.

The project investigates whether structure-aware retrieval and interactive clarification measurably enhance legal guidance quality over standard Retrieval-Augmented Generation (RAG) pipelines. The planned Phase II evaluation formulates an empirical protocol testing two hypotheses across controlled baselines B0â€“B3 and a matched-facts control over a frozen benchmark of 80 consumer scenarios, evaluated via blinded expert scoring and confidence intervals. This Phase I report establishes the formal problem definition, a comparative literature review of foundational publications, a study of existing platforms, the complete architectural blueprint, and the experimental methodology. Quantitative performance improvements are not claimed at this design stage. Neethi Mitra is engineered to provide accessible, verifiable procedural guidance and evidence checklists, serving strictly as an educational decision-support tool rather than a substitute for professional legal counsel.

**Keywords:** Legal information, Retrieval-augmented generation, Consumer Protection Act 2019, Structure-aware chunking, Fact-slot clarification, Citation checking, Malayalam, Document simplification

i

# **CONTENTS**

|**Abstrac**|**t**||**i**|
|---|---|---|---|
|**List of F**|**igures**||**v**|
|**List of**|**Tables**||**vi**|
|**List of**|**Abbrevi**|**ations**|**vii**|
|**1**<br>**Intr**|**oductio**|**n**|**1**|
||1.1|Background . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .|1|
||1.2|Relevance . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .|2|
|||1.2.1<br>Relevance to SDG Goals . . . . . . . . . . . . . . . .|3|
|**2**<br>**Prob i**|**lem Idi**|**entification and Objectives**|**4**|
||2.1|System Study . . . . . . . . . . . . . . . . . . . . . . . . . . . . .|4|
||2.2|Problem Definition . . . . . . . . . . . . . . . . . . . . . . . . . .|4|
|||2.2.1<br>Research Question and Hypotheses . . . . . . . . . .|5|
||2.3|Objectives of the Project<br>. . . . . . . . . . . . . . . . . . . . . . .|5|
||2.4|Scope and Applications . . . . . . . . . . . . . . . . . . . . . . . .|6|
|**3**<br>**Lite**|**rature**<br>3.1|**Review and System Study**<br> Reducing Hallucinations in Legal AI: A Retrieval-Augmented Generatio|**8**<br>n-|
|||Based Model for Accurate Legal Guidance [1] . . . . . . . . . . . .|9|
|||3.1.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|10|
|||3.1.2<br>Limitations and Research Gap . . . . . . . . . . . . .|10|
||3.2|GLQA: A Generation-Based Method for Legal Question Answering [2]|10|
|||3.2.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|11|
|||3.2.2<br>Limitations and Research Gap . . . . . . . . . . . . .|11|
||3.3|Chunking Strategy for Retrieval Augmented Generation in Regula-||
|||tion Documents [3] . . . . . . . . . . . . . . . . . . . . . . . . . .|12|
|||3.3.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|13|
|||3.3.2<br>Limitations and Research Gap . . . . . . . . . . . . .|13|



ii

|3.4 Consumer Complaints Classification Using Deep Learning and Word||
|---|---|
|Embeddin Models [4]|14|
|g . . . . . . . . . . . . . . . . . . . . . . . .||
|3.4.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|15|
|3.4.2<br>Limitations and Research Gap . . . . . . . . . . . . .|15|
|3.5 AI-Based Legal Support System for Empowering Consumer Justice [5]|15|
|3.5.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|16|
|3.5.2<br>Limitations and Research Gap . . . . . . . . . . . . .|16|
|3.6 Topic-Driven Contractual Language Understanding and Summariza-||
|tion [6]<br>. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .<br><br>|17<br>|
|3.6.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|18|
|3.6.2<br>Limitations and Research Gap . . . . . . . . . . . . .|18|
|3.7 Redefining Legal Access: A RAG-Based AI System for Indian Law||
|(LegalEase) [7] . . . . . . . . . . . . . . . . . . . . . . . . . . . .|18|
|3.7.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|19|
|3.7.2<br>Limitations and Research Gap . . . . . . . . . . . . .|19|
|3.8 Grahak-Nyay: Consumer Grievance Redressal through Large Lan-||
|guage Models [8] . . . . . . . . . . . . . . . . . . . . . . . . . . .|20|
|3.8.1<br>Advantages . . . . . . . . . . . . . . . . . . . . . . .|21|
|3.8.2<br>Limitations and Research Gap . . . . . . . . . . . . .|21|
|3.9 Literature Review Summary<br>. . . . . . . . . . . . . . . . . . . . .|21|
|3.10 Existing System Study<br>. . . . . . . . . . . . . . . . . . . . . . . .|24|
|3.10.1 Nyaya Setu . . . . . . . . . . . . . . . . . . . . . . .|24|
|3.10.2 National Consumer Helpline (NCH) . . . . . . . . . .|25|
|3.10.3 e-Jagriti . . . . . . . . . . . . . . . . . . . . . . . . .|26|
|3.10.4 AskCAB . . . . . . . . . . . . . . . . . . . . . . . .|27|
|3.10.5 NyaySahay . . . . . . . . . . . . . . . . . . . . . . .|28|
|3.10.6 Comparative Analysis of Existing Systems . . . . . .|29|
|3.10.7 Advantages of Neethi Mitra (Planned) . . . . . . . . .|31|
|3.10.8 Applications of the Proposed System . . . . . . . . .|31|
|**4**<br>**Problem Analysis and Design Methodology**|**33**|
|4.1 High Level Design<br>. . . . . . . . . . . . . . . . . . . . . . . . . .|33|
|4.2 Modules Proposed<br>. . . . . . . . . . . . . . . . . . . . . . . . . .|34|



iii

||4.2.1|Module 1: Legal Knowledge Base . . . . . . . . . . .|34|
|---|---|---|---|
||4.2.2|Module 2: Situation Assessment . . . . . . . . . . . .|36|
||4.2.3|Module 3: Action and Guidance Engine . . . . . . . .|37|
||4.2.4|Module 4: Document Simplifier . . . . . . . . . . . .|39|
|4.3|Algorithms /|Technologies Proposed . . . . . . . . . . . . . . . . .|41|
||4.3.1|Structure-Aware Retrieval (H1) . . . . . . . . . . . .|41|
||4.3.2|Targeted Clarification with a Stopping Rule (H2) . . .|41|
||4.3.3|Document Simplification and Englishâ€“Malayalam Ac-||
|||cess . . . . . . . . . . . . . . . . . . . . . . . . . . .|41|
|4.4|Worked Exa|mple: A Defective Online Purchase . . . . . . . . . . .|42|
|4.5|Evaluation D|esign . . . . . . . . . . . . . . . . . . . . . . . . . . .|43|
||4.5.1|Controlled Baseline Comparisons . . . . . . . . . . .|43|
||4.5.2|Evaluation Set: 80 Frozen Scenarios . . . . . . . . . .|43|
||4.5.3|Metrics . . . . . . . . . . . . . . . . . . . . . . . . .|43|
||4.5.4|Analysis Plan and Decision Rules . . . . . . . . . . .|44|
||4.5.5|Scoring Rubric . . . . . . . . . . . . . . . . . . . . .|45|
|4.6|Feasibility St|udy<br>. . . . . . . . . . . . . . . . . . . . . . . . . . .|45|
|4.7|System Requ|irements . . . . . . . . . . . . . . . . . . . . . . . . .|46|
||4.7.1|Hardware Requirements . . . . . . . . . . . . . . . .|46|
||4.7.2|Software Requirements<br>. . . . . . . . . . . . . . . .|46|
||4.7.3|Data and Sources Identified . . . . . . . . . . . . . .|47|
||4.7.4|Data to Be Visualised in Phase II<br>. . . . . . . . . . .|47|
|**5**<br>**Project Plan**|**ning and Sc**|**heduling**|**48**|
|5.1|Project Plan|. . . . . . . . . . . . . . . . . . . . . . . . . . . . . .|48|
|5.2|Task Allocat|ion . . . . . . . . . . . . . . . . . . . . . . . . . . . .|50|
|**6**<br>**Conclusion**|||**51**|
|**7**<br>**Scope of fut**|**ure study**||**52**|
|**References**|||**53**|



iv

# **LIST OF FIGURES**

|3.1|Nyaya Setu official interface . . . . . . . . . . . . . . . . . . .|. . . . . .<br>25|
|---|---|---|
|3.2|National Consumer Helpline (NCH 2.0) interface . . . . . . . .|. . . . . .<br>26|
|3.3|e-Jagriti interface . . . . . . . . . . . . . . . . . . . . . . . . .|. . . . . .<br>27|
|3.4|AskCAB interface . . . . . . . . . . . . . . . . . . . . . . . . .|. . . . . .<br>28|
|3.5|NyaySahay interface<br>. . . . . . . . . . . . . . . . . . . . . . .|. . . . . .<br>29|
|4.1|High-Level Design (HLD) of Neethi Mitra . . . . . . . . . . . .|. . . . . .<br>34|
|4.2|Module 1 â€“ Legal Knowledge Base . . . . . . . . . . . . . . . .|. . . . . .<br>36|
|4.3|Module 2 â€“ Situation Assessment . . . . . . . . . . . . . . . . .|. . . . . .<br>37|
|4.4|Module 3 â€“ Action and Guidance Engine . . . . . . . . . . . . .|. . . . . .<br>39|
|4.5|Module 4 â€“ Document Simplifier . . . . . . . . . . . . . . . . .|. . . . . .<br>40|
|5.1|Gantt chart of the Phase I project design schedule . . . . . . . .|. . . . . .<br>48|



v

# **LIST OF TABLES**

|3.1|Reported correctness (%) of proposed versus sequential chunking [3] . . .|.<br>13|
|---|---|---|
|3.2|Comparative Analysis of the Literature Review<br>. . . . . . . . . . . . . .|.<br>22|
|3.3|Comparison of Existing Systems with Neethi Mitra . . . . . . . . . . . .|.<br>30|
|4.1|Three-layer citation checking . . . . . . . . . . . . . . . . . . . . . . . .|.<br>38|
|4.2|Fixed-size baseline versus structure-aware retrieval . . . . . . . . . . . .|.<br>41|
|4.3|Illustrative interaction for a defective online purchase . . . . . . . . . . .|.<br>42|
|4.4|Controlled baseline variants . . . . . . . . . . . . . . . . . . . . . . . . .|.<br>43|
|4.5|Planned frozen evaluation set . . . . . . . . . . . . . . . . . . . . . . . .|.<br>43|
|4.6|Evaluation metrics<br>. . . . . . . . . . . . . . . . . . . . . . . . . . . . .|.<br>44|
|4.7|Operational definitions of the measures<br>. . . . . . . . . . . . . . . . . .|.<br>45|
|4.8|Proposed software requirements<br>. . . . . . . . . . . . . . . . . . . . . .|.<br>46|
|5.1|Phase I schedule . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .|.<br>48|
|5.2|Phase II plan with acceptance gates . . . . . . . . . . . . . . . . . . . . .|.<br>49|
|5.3|Project tasks and required resources<br>. . . . . . . . . . . . . . . . . . . .|.<br>50|
|5.4|Resource-wise Task Allocation . . . . . . . . . . . . . . . . . . . . . . .|.<br>50|



vi

# **LIST OF ABBREVIATIONS**

|**Abbreviation**|**Expansion**|
|---|---|
|AI|Artificial Intelligence|
|API|Application Programming Interface|
|BERT|Bidirectional Encoder Representations from Transformers|
|BLEU|Bilingual Evaluation Understudy|
|BNS|Bharatiya Nyaya Sanhita|
|BNSS|Bharatiya Nagarik Suraksha Sanhita|
|BSA|Bharatiya Sakshya Adhiniyam|
|CCR|Citation Correctness Ratio|
|CPA|Consumer Protection Act|
|FAISS|Facebook AI Similarity Search|
|FastAPI|Fast Application Programming Interface|
|FIR|First Information Report|
|IPC|Indian Penal Code|
|IT Act|Information Technology Act|
|LLM|Large Language Model|
|MRR|Mean Reciprocal Rank|
|NALSA|National Legal Services Authority|
|NCH|National Consumer Helpline|
|NLP|Natural Language Processing|
|PDF|Portable Document Format|
|RAG|Retrieval-Augmented Generation|
|ROUGE|Recall-Oriented Understudy for Gisting Evaluation|
|SBERT|Sentence-BERT|
|SDG|Sustainable Development Goal|
|UI|User Interface|



vii

# **Chapter 1**

# **INTRODUCTION**

Citizens often need help with everyday legal matters such as consumer complaints, cyber fraud, road accidents and property disputes. For consumer issues, official legal information and grievance services exist, but they are distributed across several government portals [10â€“ 14]. A citizen may not know which provision, authority or form applies to their situation, or what evidence they should keep. General-purpose AI tools can produce fluent answers, but fluent text does not by itself show that each claim is tied to a verified source or a usable procedure. Research has explored retrieval-grounded legal question answering [1,2,7], and consumer-grievance assistance already has a close precedent [8].

**NEETHI MITRA â€“ AI-Powered Legal Information Platform** is proposed as a platform that gives simple, source-linked legal information to citizens. It combines fact clarification, evidence-linked guidance and plain-language document explanation in one workflow. Consumer complaints (defective products, refunds and service deficiencies under the Consumer Protection Act, 2019) are the first domain studied. The design draws on work on legal retrieval [1, 2], structure-aware chunking [3], complaint classification and consumer-support systems [4,5], legal-document simplification [6], multilingual Indian-law retrieval [7] and consumer-grievance retrieval-augmented generation [8].

The main objective of Neethi Mitra is to study whether structure-aware retrieval combined with targeted clarification improves source-supported procedural answers over basic retrieval-augmented generation (RAG). The project is delivered as an applied B.Tech prototype with an inspectable source register and a reviewed scenario set. Neethi Mitra provides general legal information only. It does not give legal advice, file complaints or predict case outcomes. Its answers apply only to the reviewed corpus snapshot, and nothing in this Phase I report is a validated result.

### **1.1 BACKGROUND**

Official legal information already exists. The Consumer Protection Act, 2019 and its rules are available through India Code and the Legislative Department, while procedures and grievance channels are available through the National Consumer Helpline, the e-Jagriti platform and the State Consumer Disputes Redressal Commission [10â€“14]. However,

1

the information is scattered across portals and written in legal language. The challenge is therefore not the existence of information but access, understanding and structured use. Professional consultation may not be practical for every first question, so basic and trustworthy guidance has value.

Recent developments in language technology make it practical to address this challenge. Large language models (LLMs) can rewrite dense legal text in plain English or Malayalam. RAG retrieves relevant passages from a trusted corpus before an answer is generated, which can reduce unsupported statements [1, 2]. Retrieval-grounded legal question answering has been studied for Indian law [1, 7] and for consumer grievances [8]. Research on regulation documents indicates that preserving document structure during chunking can improve RAG answers [3]. Classification of consumer complaints [4] and consumer-justice chatbots [5] support the first step of understanding the userâ€™s problem. Work on contract summarisation [6] motivates explaining documents clause by clause.

Even so, a fluent answer does not establish that a claim is supported by a source. A vague question may also omit facts that change the relevant guidance. These observations motivate the central ideas of Neethi Mitra: a versioned official-source register, structureaware retrieval, fact-slot clarification with a stopping rule, three-layer citation checking, and explicit abstention when evidence is inadequate.

### **1.2 RELEVANCE**

Consumer problems such as defective products, refunds and service deficiencies are common, and the remedies defined by the Consumer Protection Act, 2019 are only useful if citizens can find and understand them. The relevant material is spread across statutory repositories and several procedural portals [10â€“14]. A citizen who does not know which provision, authority or form applies, or what evidence to keep, is poorly placed to start a complaint.

Existing research supports different parts of the solution. Retrieval-grounded legal Q&A has been studied for Indian law and for consumer grievances [1, 7, 8]. Chunking research motivates preserving legal structure [3], and consumer-support work addresses classification and dialogue [4, 5]. Contract-simplification research supports clause-level explanation [6]. Neethi Mitra is relevant because it brings clarification, retrieval, citation checking and document explanation into one workflow. It also tests, on shared consumer scenarios, how

2

retrieval structure and targeted clarification affect source-supported procedural answers.

The platform is intended for the following users:

- Citizens with a consumer problem such as a defective product, a refund or a service deficiency.

- Users who write in English or Malayalam.

- Users who hold a consumer notice or agreement that they want explained.

A web interface gives a first informational answer before a complaint is filed. The answer includes procedure steps and an evidence checklist (for example invoice, order record and correspondence). Possible future use at legal-aid and NGO desks or government helpdesks is noted, but it is not evaluated in this project. The practical usefulness of the system depends on source quality, reviewer access and completion of the core workflow.

#### **1.2.1 Relevance to SDG Goals**

The proposed Neethi Mitra system is relevant to the following Sustainable Development Goals (SDGs) [17]:

- **SDG 16 - Peace, Justice and Strong Institutions:** The system supports equal access to justice (Target 16.3) and public access to information (Target 16.10) by making official legal information understandable and traceable to its sources.

- **SDG 10 - Reduced Inequalities:** Englishâ€“Malayalam output and plain-language explanations aim to lower the language and literacy barriers that people face when using legal procedures.

SDG alignment is a motivation rather than a claimed outcome. The impact of the system on access to justice is not measured in this project.

3

# **Chapter 2**

# **PROBLEM IDENTIFICATION AND OBJECTIVES**

### **2.1 SYSTEM STUDY**

Existing work and services address parts of the consumer legal-information problem. Legal RAG studies [1,2,7] show retrieval-grounded question answering, but each is evaluated on its own corpus. A chunking study [3] found that structure-aware chunking helped on Indonesian regulations, and it was not tested on the Indian Actâ€“sectionâ€“clause structure. Consumer classification and support systems [4, 5] address complaint categorisation and assistance, which differs from evaluating source-supported procedural guidance when facts are missing. Grahak-Nyay [8] is the closest precedent, an open-source LLM with RAG for Indian consumers, and its abstract does not report a controlled test of retrieval structure or clarification.

Government platforms such as the National Consumer Helpline and e-Jagriti support grievance registration and case filing [10, 11]. Citizen-oriented AI legal assistants such as Nyaya Setu, AskCAB and NyaySahay provide chat-based legal information [9, 15, 16, 18]. For these services, features such as citation checking, Malayalam support and document upload are mostly advertised or not specified on the reviewed pages. They are therefore not compared without a repeatable protocol. â€œNot reportedâ€ means that the reviewed sources do not state a feature. It is not evidence of absence.

Neethi Mitra is proposed as a focused consumer-complaint workflow with fact-slot clarification, evidence-linked guidance and a controlled evaluation. No advantage over any existing system is claimed before Phase II testing.

### **2.2 PROBLEM DEFINITION**

Citizens cannot easily obtain legal information for everyday consumer problems that is simple, linked to verifiable sources and complete enough to act on. The problem has four parts.

1. **Scattered, dense sources:** Statutes, rules and procedures sit on different portals in legal language.

4

2. **Missing facts:** A vague question may omit facts that change the relevant guidance.

3. **Unverified fluency:** Fluent text alone does not show that a claim is supported by a source.

4. **Incomplete procedure:** Guidance must cover the steps, evidence and authority the citizen needs [1,7,8].

The problem addressed by Neethi Mitra is therefore to design and evaluate a consumer legal-information prototype. The prototype should clarify missing facts, retrieve evidence from a versioned official-source corpus and produce source-linked procedural guidance. When evidence is inadequate, it should give a qualified response or abstain.

#### **2.2.1 Research Question and Hypotheses**

**Research question:** Does structure-aware retrieval with targeted clarification improve source-supported procedural answers over basic RAG?

- **H1 (Retrieval):** Preserving section boundaries improves retrieval relevance relative to fixed-size chunks.

- **H2 (Clarification):** Collecting missing procedural facts improves completeness without increasing unsupported claims.

Both hypotheses will be tested in Phase II on a frozen 80-scenario set. The bounded contribution of the project is a controlled comparison of structure and clarification on the same consumer scenarios. Legal RAG and consumer-grievance chatbots already exist [1,7, 8], and no superiority is claimed.

### **2.3 OBJECTIVES OF THE PROJECT**

The main objective of Neethi Mitra is to show whether structure-aware retrieval with targeted clarification improves source-supported procedural answers.

The specific objectives and their verifiable deliverables are:

1. To build a traceable corpus, delivered as a versioned official-source register with section-linked chunks and verified through an extraction and metadata audit.

5

2. To implement reliable interaction, delivered as fact-slot clarification, retrieval and evidence-linked guidance, and verified through logged end-to-end scenarios.

3. To explain selected documents, delivered as clause explanations beside original excerpts, and verified through a meaning-preservation review.

4. To test the design, delivered as controlled baselines and a Malayalam subset, and verified through a frozen test set and scored outputs.

### **2.4 SCOPE AND APPLICATIONS**

**Core prototype:** defective products, refunds and service deficiencies; clarification, retrieval, citations and procedure checklists; official sources and an explicit coverage register.

**Controlled extension:** Englishâ€“Malayalam output on a reviewed subset; document explanation for permitted consumer notices and agreements; scanned-document OCR only after digital-PDF validation.

**Future domains:** cybercrime and online fraud, road accidents and property matters, and broader statutory and state coverage.

The initial jurisdiction is the Indian central consumer framework and Kerala service information, reviewed before indexing. Issues outside this coverage trigger a fallback response.

**Applications** The system may help:

- Citizens with consumer problems, through a first informational answer, procedure steps and an evidence checklist.

- Users who want a plain-language explanation of permitted consumer notices and agreements.

- Malayalam-speaking users, through reviewed Englishâ€“Malayalam output for selected scenarios.

- Legal-aid and NGO desks and government helpdesks, as possible future use that is not evaluated.

6

#### **Assumptions and limitations.**

- Official sources are assumed to be available and to be versioned, hashed and reviewed before indexing.

- A legal-domain reviewer is assumed to be committed before Phase II to approve evidence spans and labels.

- One versioned LLM API is used, and the exact model is chosen after a small pilot.

- Answers apply only to the reviewed corpus snapshot, and there is no guarantee of legal correctness.

- A small benchmark and limited reviewers cannot establish population-wide reliability.

- No low-cost or real-time claim is made before cost and latency are measured.

- Phase I delivers a research design, and nothing in it is a validated result.

Neethi Mitra provides general legal information only. It gives no legal advice, does not file complaints and does not predict outcomes.

7

# **Chapter 3**

# **LITERATURE REVIEW AND SYSTEM STUDY**

Legal information systems aim to make statutory enactments, administrative procedures, and citizen rights easier to discover, comprehend, and navigate. While generative large language models (LLMs) offer accessible natural language interfaces, unconstrained generation frequently results in fabricated legal provisions, distorted interpretations, and phantom citations [1, 2, 7]. Retrieval-Augmented Generation (RAG) grounds generated outputs in retrieved statutory text, but its operational reliability is heavily governed by corpus coverage, retrieval quality, structural chunking granularity, and citation support. In consumer dispute resolution, recent research has addressed automated complaint classification [4], conversational legal assistance [5], and grievance redressal pipelines [8].

This review systematically analyzes eight foundational works published between 2023 and 2026. Seven are IEEE or Springer journal or conference publications, and one is an ACL workshop proceedings paper (Grahak-Nyay [8]). They were selected for their direct contributions to legal information retrieval, statutory chunking, consumer complaint understanding, and legal document simplification. The literature search was conducted across IEEE Xplore, SpringerLink, and associated academic repositories using query terms such as â€œlegal RAGâ€, â€œhallucinations in legal AIâ€, â€œregulation chunkingâ€, â€œIndian legal chatbotâ€, and â€œlegal document simplificationâ€.

For each work, the problem context, working methodology, technology stack, and experimental outcomes are synthesized into a coherent analytical narrative, followed by structured evaluations of its advantages, limitations, and identified research gaps. Because the evaluated systems operate across disparate corpora and metrics, reported scores are interpreted in context rather than ranked directly against one another. Following the individual paper reviews, an analytical summary and a comprehensive literature summary table are presented.

8

### **3.1 REDUCING HALLUCINATIONS IN LEGAL AI: A RETRIEVALAUGMENTED GENERATION-BASED MODEL FOR ACCURATE LEGAL GUIDANCE [1]**

Gupta et al. (IEEE Access, vol. 14, 2026) investigate the critical challenge of factual hallucinations, invalid interpretations, and fabricated statutory citations in Indian legal question answering [1]. When commercial and open-weight large language models are prompted directly on specialized legal inquiries, their probabilistic token generation routinely invents statutory provisions that do not exist in gazetted legislation. To mitigate unsupported outputs, the authors evaluate retrieval grounding across an empirical pipeline designed to determine whether dense vector retrieval over official statutory sources can systematically suppress generative confabulation across direct, indirect, and intentionally unanswerable citizen inquiries.

The technical workflow follows a decoupled retrieve-then-generate architecture. A focused corpus of 17 Indian legal documents comprising 297 pages of official government legislation was acquired from central legislative portals, converted from PDF to Markdown format, and segmented into semantic chunks. For an incoming natural language legal query, dense numerical representations are generated using three candidate embedding models: MPNet ( `all-mpnet-base-v2` ), MiniLM ( `all-MiniLM-L6-v2` ), and DistilRoBERTa. Candidate chunks are retrieved via vector similarity search and injected into the prompt context of an autoregressive generator. The authors systematically benchmarked six embeddingâ€“ LLM combinations pairing the retrieval models with Llama 2, Llama 3.1, Gemma 2, Qwen 2.5, Phi 3.5, and Mistral 7B.

Answer fidelity was quantitatively evaluated using ROUGE, BLEU, MPNet semantic similarity, BERTScore F1, and retrieval Mean Reciprocal Rank (MRR). The highestperforming configuration was the pairing of Llama 2 with `all-mpnet-base-v2` , achieving a BERTScore F1 of 56.87% and a BLEU score of 15.49. Furthermore, the inclusion of an explicit unanswerable-query evaluation demonstrated that grounding significantly improves the modelâ€™s capacity to abstain from answering when relevant statutory evidence is absent from the indexed corpus, rather than hallucinating an unsupported answer.

9

#### **3.1.1 Advantages**

- Evaluates dense retrieval grounding as an empirical mechanism to suppress unsupported answers and citation fabrications in Indian legal contexts.

- Provides a systematic benchmark across six distinct open-weight LLMs and three transformer embedding architectures.

- Incorporates an explicit evaluation set of unanswerable queries to test model abstention and refusal behavior.

#### **3.1.2 Limitations and Research Gap**

- The statutory corpus is restricted to only 17 documents (297 pages), representing a very narrow snapshot of Indian legislation.

- Retrieval grounding reduces the frequency of hallucinations but does not eliminate reasoning errors or subtle misinterpretations of legal provisos.

- The evaluation relies primarily on n-gram and semantic similarity metrics (BLEU, BERTScore), which measure linguistic overlap rather than substantive legal correctness or procedural validity.

- The architecture functions as a single-turn question-answering system and does not provide multi-turn situation assessment, document simplification, or procedural filing guidance.

**Relevance to Neethi Mitra:** Its unanswerable-query protocol directly motivates the design of Neethi Mitraâ€™s abstention engine and fallback evaluation metrics.

### **3.2 GLQA: A GENERATION-BASED METHOD FOR LEGAL QUESTION ANSWERING [2]**

Zhang et al. (IJCNN, 2023) address the limitations of conventional extractive question answering in the legal domain, where citizen inquiries require comprehensive, free-form explanations rather than disjointed statutory snippets [2]. Open-ended legal inquiries typically depend on synthesizing multiple interrelated statutory articles. However, standard

10

generative approaches struggle to balance coverage and precision, as retrieving too many provisions introduces semantic noise that dilutes the generatorâ€™s reasoning capabilities.

The proposed GLQA architecture integrates an external legal article store with a sequence-to-sequence generation pipeline using a dual-component T5 framework. When a legal question is received, a T5-based dense retriever projects the inquiry and candidate legal articles into a shared latent space and extracts the top- _k_ relevant statutory articles. A T5-based answer generator subsequently produces a natural language answer conditioned jointly on the original question and the retrieved articles. To ensure optimal coordination between evidence selection and answer synthesis, the retriever and generator are trained end-to-end using positive and negative article-question pairs.

The framework was evaluated on a large-scale Chinese legal question-answering benchmark against multiple baseline architectures, including UniLM and MVR. GLQA obtained ROUGE-1 of 47.93, ROUGE-2 of 22.86, ROUGE-L of 32.92, BLEU-1 of 29.74, and BLEU2 of 15.39. In human qualitative evaluations, GLQA achieved an average relevance score of 4.12 out of 5.00, compared to 3.96 for UniLM-large and 3.23 for MVR-large. The study confirmed that retrieved legal context significantly improves answer coherence over ungrounded baselines, while also demonstrating that retrieving excessive context introduces noisy, irrelevant articles that impair response accuracy.

#### **3.2.1 Advantages**

- Joint training of the dense retriever and generative reader aligns article retrieval directly with generation utility.

- Decoupling statutory storage into an external article database allows continuous legal updates and amendments without retraining the underlying language model.

- Generates fluent, synthesized legal explanations rather than verbatim extractive quotes.

#### **3.2.2 Limitations and Research Gap**

- Evaluated exclusively on a Chinese civil law benchmark, meaning the retrieval behavior and findings cannot be assumed to generalize directly to the Indian commonlaw statutory framework.

11

- The authors observe that when the top- _k_ context window expands beyond optimal limits, semantic noise from irrelevant legal articles misguides the generator.

- The system operates as a standalone single-turn QA tool and lacks mechanisms for interactive fact elicitation, user document simplification, or step-by-step procedural assistance.

**Relevance to Neethi Mitra:** It supports the decoupled retrieval-grounded design of Neethi Mitra and directly motivates its capped evidence budget (2,500 tokens) to prevent context noise.

### **3.3 CHUNKING STRATEGY FOR RETRIEVAL AUGMENTED GENERATION IN REGULATION DOCUMENTS [3]**

Fadillah et al. (ICCE-Taiwan, 2024) investigate how text segmentation strategies impact retrieval precision and generation fidelity in regulatory documents [3]. Legal and regulatory texts possess rigid legislative hierarchies consisting of titles, chapters, articles, sub-clauses, and provisos. Standard RAG implementations utilize naive sequential chunking based on fixed character or token counts with arbitrary sliding overlaps. The authors demonstrate that naive slicing routinely breaks statutory provisions across arbitrary boundaries, detaching legislative exceptions, penalty clauses, and definitions from their parent sections.

To resolve this structural disconnect, the proposed methodology follows an endto-end four-stage pipeline comprising hierarchical parsing, contextual chunking, dense vector indexing, and grounded generative retrieval. Raw regulatory documents are parsed deterministically into structural units corresponding to Titles, Articles, and Paragraphs rather than arbitrary token counts. The structural context and parent metadata of each article are retained and bound directly to every sub-clause chunk before vectorization. These metadataenriched chunks are embedded into a dense vector index using transformer models. During query processing, user questions are matched against the index using semantic similarity search to extract the most relevant top- _k_ statutory passages. Because the retrieved chunks preserve surrounding conditions and parent context, the downstream generator (such as GPT3.5 Turbo or Mistral-small) receives coherent, legally intact evidence prompts.

The proposed strategy was benchmarked against naive sequential chunking on an Indonesian capital-market regulatory corpus across both multiple-choice (MCQ) and complex

12

essay tasks at temperatures _T_ = 0 and _T_ = 0 _._ 5. As summarized in Table 3.1, structureaware chunking consistently outperformed sequential chunking across seven of the eight experimental configurations. On Mistral-small for MCQ tasks at _T_ = 0 _._ 5, structure-aware chunking achieved 70% correctness compared to 42% for sequential chunking. Similarly, on GPT-3.5 Turbo for essay tasks at _T_ = 0 _._ 5, the proposed strategy scored 76% versus 62% for the sequential baseline. The only setting without a performance difference was the Mistralsmall essay task at _T_ = 0 _._ 5, where both methods achieved 58%.

Table 3.1: Reported correctness (%) of proposed versus sequential chunking [3]

|**Task**|**Model**|_T_|**Proposed**|**Sequential**|
|---|---|---|---|---|
|MCQ|GPT-3.5 Turbo|0|72|70|
|MCQ|GPT-3.5 Turbo|0.5|75|64|
|MCQ|Mistral-small|0|68|52|
|MCQ|Mistral-small|0.5|70|42|
|Essay|GPT-3.5 Turbo|0|69|64|
|Essay|GPT-3.5 Turbo|0.5|76|62|
|Essay|Mistral-small|0|62|54|
|Essay|Mistral-small|0.5|58|58|



#### **3.3.1 Advantages**

- Demonstrates that structure-aware chunking outperforms arbitrary sequential slicing across both objective and generative reasoning tasks.

- Preserves statutory boundaries, ensuring conditional rules, definitions, and penalties remain bound to parent provisions.

- Retains structural metadata tags with each text chunk to assist downstream retrieval ranking.

#### **3.3.2 Limitations and Research Gap**

- Findings are derived solely from a specialized Indonesian capital-market regulatory corpus.

- The Indian parliamentary statutory hierarchy (Act _â†’_ Chapter _â†’_ Section _â†’_ Subsection _â†’_ Clause _â†’_ Proviso) was not evaluated.

13

- Certain edge cases, such as the Mistral-small essay task at _T_ = 0 _._ 5, showed no performance gains over sequential chunking.

**Relevance to Neethi Mitra:** This study provides the direct empirical motivation for Hypothesis 1 (H1) in Neethi Mitra, which tests whether section-aware statutory chunking outperforms fixed-size (500/50 token) sliding-window baselines on Indian consumer protection legislation.

### **3.4 CONSUMER COMPLAINTS CLASSIFICATION USING DEEP LEARNING AND WORD EMBEDDING MODELS [4]**

Vinayak and Jyotsna (IEEE ICCCNT, 2023) examine the operational problem of triaging and categorizing large volumes of unstructured consumer complaints into predefined dispute categories [4]. Redressal portals receive substantial volumes of citizen complaints daily, often characterized by colloquial phrasing, emotional narratives, and inconsistent terminology. Automated, reliable routing of incoming grievances is essential to direct consumers to appropriate administrative departments and dispute resolution mechanisms.

The study evaluates supervised deep-learning text classification pipelines on a publicly available corpus of consumer complaints published by the Consumer Financial Protection Bureau (CFPB), categorized across six major financial product departments. The authors systematically evaluated multiple text representation methods, including Word2Vec, GloVe, and transformer-based contextual representations (DistilBERT). The extracted embeddings were supplied to several deep learning classification architectures, culminating in a hybrid DistilBERT + Convolutional Neural Network (CNN) framework designed to capture both global semantic dependencies and local n-gram feature patterns.

In experimental benchmarking, the hybrid DistilBERT + CNN architecture achieved an overall F-score of approximately 93%, outperforming standalone CNN, LSTM, and classical machine learning baselines (Support Vector Machines and Naive Bayes). The study established that combining contextual transformer representations with convolutional feature extractors can accurately categorize messy consumer complaint narratives into departmental dispute classifications.

14

#### **3.4.1 Advantages**

- Provides an effective method for automated categorisation and routing of large-scale consumer grievance narratives.

- Systematically compares traditional word representations (Word2Vec, GloVe) with modern contextual embeddings (DistilBERT).

- Achieves high classification performance (approximately 93% F-score) on real-world citizen grievance data.

#### **3.4.2 Limitations and Research Gap**

- Evaluated exclusively within a US financial regulatory context across six administrative categories.

- Text classification identifies complaint categories but does not provide legal interpretation, statutory rights analysis, or actionable procedural guidance.

- The model does not support interactive dialogue to clarify ambiguous claims or check missing factual details.

**Relevance to Neethi Mitra:** Neethi Mitra incorporates automated issue classification as an initial routing step, but recognizes that category prediction alone cannot replace sourcegrounded procedural guidance.

### **3.5 AI-BASED LEGAL SUPPORT SYSTEM FOR EMPOWERING CONSUMER JUSTICE [5]**

Christopher et al. (IEEE IITCEE, 2026) propose an interactive multilingual legal advisory system designed to assist Indian consumers in understanding their statutory rights, preparing formal complaints, and navigating dispute filing procedures [5]. In multilingual societies, language barriers and formal legal drafting present major obstacles for everyday citizens seeking remedies for defective goods or unfair trade practices. The system aims to bridge this divide through spoken and textual conversational assistance in regional Indian languages.

15

The platform architecture integrates speech processing, machine translation, natural language understanding, and rule-based dialogue management. Users interact by submitting grievance narratives via text or spoken Tamil audio. Spoken input is transcribed using Whisper, after which the Tamil text is translated into English using IndicTrans2 (with M2M100 also evaluated). A fine-tuned Legal-BERT model identifies the userâ€™s intent and extracts named entities (such as product details, purchase dates, vendor names, and disputed amounts). Dialogue management is governed by the Rasa conversational framework, which executes rule-based slot-filling and returns pre-formulated guidance templates derived from the Consumer Protection Act, complaint drafting templates, and institutional FAQs. The system backend utilizes FastAPI and MongoDB, with user interfaces deployed on React and Streamlit.

The paper outlines an extensive evaluation rubric covering classification accuracy, precision, recall, F1-score, Word Error Rate (WER) for transcription, BLEU for translation, and user satisfaction metrics. However, concrete numerical performance scores and benchmark results are not reported in the publication. The study serves as an architectural blueprint for combining speech recognition, neural translation, legal entity recognition, and dialogue workflows within a unified consumer justice platform.

#### **3.5.1 Advantages**

- Focuses directly on consumer justice by integrating speech input, neural translation, legal intent recognition, and dialogue management.

- Supports vernacular Tamil speech and text input, lowering barriers for non-English speakers.

- Utilizes fine-tuned Legal-BERT for domain-specific entity extraction from consumer grievances.

#### **3.5.2 Limitations and Research Gap**

- The publication does not provide numerical evaluation scores or a reproducible dataset split breakdown.

- Relies on static response templates instead of dynamic statutory retrieval and citation verification.

16

- It does not evaluate document simplification or structured evidence checklists for consumer filings.

**Relevance to Neethi Mitra:** It keeps the consumerâ€™s facts explicit, links guidance to reviewed sources, and evaluates procedural completeness with a defined rubric.

### **3.6 TOPIC-DRIVEN CONTRACTUAL LANGUAGE UNDERSTANDING AND SUMMARIZATION [6]**

Harikrishnan et al. (IEEE CONIT, 2024) investigate the automated simplification and summarization of commercial contracts to assist non-specialist users in identifying critical terms, obligations, and liabilities [6]. Contracts and consumer service agreements are characterized by complex syntax, dense legal jargon, and nested conditions. When users attempt to read complete agreements end-to-end, critical liabilities and termination clauses are often overlooked, leading to unintentional contractual non-compliance.

The proposed system applies a multi-stage, topic-driven summarization pipeline. Evaluated on the Contract Understanding Atticus Dataset (CUAD v1, comprising 510 commercial contracts with over 13,000 annotated labels) supplemented by approximately 3,000 manually annotated clauses, the workflow begins by segmenting contracts into individual clauses. A supervised BERTopic model (combining SBERT sentence embeddings, UMAP dimensionality reduction, HDBSCAN clustering, and c-TF-IDF keyword weighting) classifies clauses into topical categories. Named Entity Recognition (NER) extracts contracting parties, and definitions are separated for dedicated processing. Finally, the grouped topical clauses are summarized using Legal Pegasus, a transformer fine-tuned for legal abstractive summarization.

The paper reports category-level classification performance with F1-scores ranging between 0.63 and 0.95 across contractual categories. However, the results table exhibits labeling inconsistencies (titled â€œBERTScore Resultsâ€ while reporting classification accuracy and F1), and detailed data split breakdowns are omitted. While the study demonstrates that topical segmentation before summarization improves factual focus, the generated summaries remain static and are not linked to the original contract excerpts.

17

#### **3.6.1 Advantages**

- Groups contract clauses into functional topics to decompose dense legal agreements into manageable sections.

- Isolates party names and statutory definitions for separate summarization and extraction.

- Demonstrates the utility of domain-specific abstractive summarization models (Legal Pegasus) for legal text.

#### **3.6.2 Limitations and Research Gap**

- Several topic clusters exhibit semantic overlap, and training clusters for certain categories remain small.

- The metric evaluation tables present inconsistent labels, and no human reference summaries were available for standard ROUGE evaluation.

- Summaries are generated as static abstractive text without linking plain-language explanations back to verbatim contract excerpts.

- The tool operates in batch mode without conversational follow-up or Indian legal grounding.

**Relevance to Neethi Mitra:** Neethi Mitra keeps clauses and original excerpts visible sideby-side and checks the preservation of parties, obligations, and dates.

### **3.7 REDEFINING LEGAL ACCESS: A RAG-BASED AI SYSTEM FOR INDIAN LAW (LEGALEASE) [7]**

Mubeen et al. (Human-Intelligent Systems Integration, vol. 7, no. 1, 2025) present LegalEase, a multilingual legal question-answering system designed to facilitate access to Indian criminal law [7]. The research focuses on assisting citizens and legal practitioners during the legislative transition from the colonial-era Indian Penal Code (IPC, 1860) to the contemporary Bharatiya Nyaya Sanhita (BNS, 2023). Cross-referencing transitional penal

18

provisions and understanding updated statutory terminology present significant challenges for the public.

The authors construct an end-to-end RAG architecture backed by vector indexing and semantic retrieval. Official statutory texts of the BNS and IPC were converted from PDF format and divided into 7,125 chunks using a sliding window of 1,000 characters with 200character overlap. Passage embeddings were indexed using FAISS for high-speed similarity search, with ChromaDB storing associated metadata. User queries retrieve top candidate passages, which are incorporated into prompt templates supplied to an LLM generator. The study systematically compared three generation models: GPT-3.5-turbo-instruct, Gemini2.5-flash, and Llama 3.1. Additionally, a multilingual translation component allows answers to be rendered in regional Indian languages.

Performance was evaluated using ROUGE overlap metrics, MPNet embedding similarity, and RAG-specific evaluation measures. The results revealed clear model trade-offs: Gemini2.5-flash attained the highest ROUGE scores for statutory answer synthesis, whereas GPT3.5-turbo-instruct achieved superior MPNet semantic similarity. The study demonstrated that vector retrieval over indexed Indian criminal codes provides an effective method for statutory question answering and navigating old-to-new code mappings.

#### **3.7.1 Advantages**

- Represents a relevant Indian legal RAG system combining FAISS indexing, ChromaDB metadata management, and multilingual translation.

- Compares multiple prominent LLMs across standardized text-overlap and embedding similarity metrics.

- Addresses the legislative transition between the Indian Penal Code and the Bharatiya Nyaya Sanhita.

#### **3.7.2 Limitations and Research Gap**

- The indexed corpus is restricted entirely to criminal statutes (BNS and IPC) and does not cover civil consumer protection or administrative procedures.

- Statutory texts are split using naive character slicing (1,000/200 overlap), which frequently severs legal provisos and procedural timelines.

19

- The system provides single-turn answers without interactive situation assessment, user document parsing, or dynamic evidence checklists.

**Relevance to Neethi Mitra:** Model choice matters, so Neethi Mitra pilots candidate models before fixing one.

### **3.8 GRAHAK-NYAY: CONSUMER GRIEVANCE REDRESSAL THROUGH LARGE LANGUAGE MODELS [8]**

Ganatra et al. (JUST-NLP 2025, pp. 53â€“72) develop Grahak-Nyay, a specialized conversational assistant designed to help Indian consumers navigate dispute redressal mechanisms [8]. The research addresses procedural complexity, legal jargon, and jurisdictional challenges across District, State, and National Consumer Commissions. The authors demonstrate that while consumers often understand their grievances conceptually, they struggle to identify appropriate statutory forums, calculate pecuniary jurisdiction, and compile required evidence.

The Grahak-Nyay architecture integrates conversational query rewriting, dense vector retrieval, and open-source generative modeling. To handle multi-turn inquiries, the userâ€™s conversational history is rewritten into a self-contained query using Llama-3.1-8B-Instruct. The rewritten query is embedded using `mxbai-embed-large-v1` and matched against a knowledge base structured as questionâ€“answer pairs and 570 annotated consumer court judgments using top-4 cosine retrieval. The paper introduces several dedicated consumer resources: GeneralQA (53 QA pairs), SectoralQA (889 QAs across 23 sectors), SyntheticQA (4,734 generated questions), and NyayChat (303 simulated multi-turn conversations). The system runs on a single NVIDIA A100 (40 GB) using Text Generation Inference (TGI).

Across 65 held-out conversations, the system reported ROUGE-1 of 66.9, ROUGE-2 of 41.1, ROUGE-L of 33.2, BERTScore of 90.9, and BLEU of 37.4. Qualitative human evaluations by legal experts scored 4.65 out of 5.00 for helpfulness, 3.61 for accuracy, and 3.12 for brevity. The authors noted that despite domain grounding, risks of hallucination, outdated citations, and invalid remedies persist when knowledge bases are not continuously audited against enacted statutes.

20

#### **3.8.1 Advantages**

- Direct domain precedent, contributing curated Indian consumer law datasets and multiturn conversational evaluation benchmarks.

- Combines standard NLP metrics with qualitative human expert evaluations across helpfulness, accuracy, and brevity.

- Demonstrates that open-source LLM pipelines (Llama-3.1-8B) can be deployed for domain-specific civic legal assistance.

#### **3.8.2 Limitations and Research Gap**

- Authors acknowledge residual risks of LLM hallucination, incorrect citations, and invalid remedies when answering complex dispute inquiries.

- Knowledge retrieval relies on pre-formulated QA pairs rather than structure-aware statutory chunks, making system responses vulnerable to gaps in the QA repository.

- Does not conduct a controlled experimental evaluation isolating the impact of retrieval structure or testing bounded clarification stopping rules on shared dispute scenarios.

**Relevance to Neethi Mitra:** Neethi Mitra isolates structure and clarification on shared scenarios and uses expert-validated labels with failures reported.

### **3.9 LITERATURE REVIEW SUMMARY**

The literature survey examines eight research works published between 2023 and 2026 across retrieval-grounded legal question answering [1, 2, 7], structure-aware chunking of regulation documents [3], consumer-complaint classification and support [4, 5], contract simplification [6], and consumer-grievance RAG [8]. The survey indicates that while retrieval grounding improves answer quality over ungrounded generation [2] and curbs unsupported answers [1], RAG lowers rather than removes errors [1,8].

Across the surveyed literature, several overarching research gaps emerge:

1. **Absence of Structure-Aware Retrieval on Indian Statutes:** Structure-aware chunking improved results on Indonesian regulations in most tested settings [3], but it was

21

not tested on the Indian Actâ€“Sectionâ€“Clause hierarchy. Current Indian systems rely on naive character slicing [7] or curated QA pairs [8].

2. **Uncontrolled Dialogue vs. Missing Facts:** Complaint classification and consumersupport systems address categorisation and dialogue, but they do not establish sourcesupported procedural completeness [4,5]. Existing assistants either answer in a single turn without key facts [1, 7] or risk open-ended drift [8], lacking an explicit stopping rule ( _â‰¤_ 3 turns).

3. **Unlinked Document Summarization:** Existing contract-simplification work produces static summaries that are not linked to original excerpts [6], leaving citizens unable to verify simplified obligations against verbatim text.

4. **Lack of Controlled Benchmark Comparisons:** Grahak-Nyay, the closest precedent, does not report a controlled test isolating retrieval structure or clarification [8].

These gaps directly motivate Neethi Mitra, which combines structure-aware retrieval (H1), bounded fact-slot clarification (H2), layered citation checks, and side-by-side document simplification in a controlled experimental comparison.

Table 3.2 presents a comparative summary of the selected studies based on their publication details, technologies discussed, and key findings along with identified research gaps. The results come from different corpora and metrics, so they are not ranked against each other.

Table 3.2: Comparative Analysis of the Literature Review

|**Sl.**|**Paper Title**|**Publication**|**Technology**|**Key Findings / Gaps**|
|---|---|---|---|---|
|**No.**||**and Year**|**Discussed**|**Identified**|
|1|Reducing Halluci-|IEEE Access,|RAG;<br>six|BERTScore<br>F1|
||nations in Legal AI|2026|embeddingâ€“LLM|of<br>56.87%.<br>Gap:|
||[1]||combinations|Evaluated on only 17|
||||(best: Llama 2 +|documents;<br>similarity|
||||all-mpnet-base-|metrics do not verify|
||||v2)|legal correctness.|



22

|**Sl.**<br>**No.**|**Paper Title**|**Publication**<br>**and Year**|**Technology**<br>**Discussed**|**Key Findings / Gaps**<br>**Identified**|
|---|---|---|---|---|
|2|GLQA:<br>Generation-Based<br>Legal<br>Question<br>Answering [2]|IJCNN, 2023|Joint T5-based ar-<br>ticle retrieval and<br>answer generation|Gains<br>over<br>baselines<br>on Chinese legal QA<br>benchmark.<br>Gap:<br>Chinese law only; high<br>top-_k_adds noise.|
|3|Chunking Strategy<br>for RAG in Reg-<br>ulation Documents<br>[3]|ICCE-<br>Taiwan,<br>2024|Hierarchical<br>title,<br>article and para-<br>graph chunking|Structure-aware chunk-<br>ing outperforms sequen-<br>tial chunking.<br>Gap:<br>Tested only on Indone-<br>sian regulatory texts.|
|4|Consumer<br>Complaints<br>Classification [4]|IEEE<br>ICCCNT,<br>2023|DistilBERT, CNN<br>classifiers,<br>word<br>embeddings|About<br>93%<br>F-score<br>on<br>US<br>CFPB<br>data.<br>Gap:<br>Categorical<br>classification alone does<br>not<br>give<br>procedural<br>legal guidance.|
|5|AI-Based<br>Legal<br>Support<br>for<br>Consumer<br>Justice [5]|IEEE<br>IITCEE,<br>2026|Legal-BERT,<br>Rasa,<br>Whisper,<br>IndicTrans2|Consumer-justice<br>pipeline<br>with<br>Tamil<br>speech and translation.<br>Gap:<br>Published<br>text<br>omits dataset size and<br>numerical<br>benchmark<br>scores.|
|6|Topic-Driven Con-<br>tract<br>Understand-<br>ing [6]|IEEE<br>CONIT,<br>2024|CUAD, supervised<br>BERTopic,<br>Legal<br>Pegasus, NER|Topic-based<br>contract<br>simplification<br>on<br>510 contracts.<br>Gap:<br>Inconsistent<br>metric<br>labels; static summaries<br>unlinked<br>to<br>source<br>excerpts.|



23

|**Sl.**<br>**No.**|**Paper Title**|**Publication**<br>**and Year**|**Technology**<br>**Discussed**|**Key Findings / Gaps**<br>**Identified**|
|---|---|---|---|---|
|7|LegalEase: RAG-<br>Based AI for In-<br>dian Law [7]|Human-<br>Intelligent<br>Systems<br>Integration,<br>2025|FAISS,<br>ChromaDB, three<br>LLMs, translation|Compares three LLMs<br>on Indian criminal law.<br>Gap:<br>BNS and IPC<br>only;<br>naive character<br>slicing severs legal pro-<br>visos.|
|8|Grahak-Nyay:|JUST-NLP|Llama-3.1-8B,|Curates<br>consumer|
||Consumer<br>Grievance|@ COLING,<br>2025|RAG,<br>mxbai-<br>embed-large-v1|QA<br>datasets,<br>570<br>judgments,<br>303|
||Redressal [8]|||simulated chats.<br>Gap:<br>Residual<br>hallucination<br>risk; no controlled test<br>of chunk structure or<br>clarification.|



### **3.10 EXISTING SYSTEM STUDY**

Several services help citizens with consumer grievances and legal questions. This section reviews five of them, namely Nyaya Setu, the National Consumer Helpline, e-Jagriti, AskCAB and NyaySahay. The features described are those shown on the public interface or officially described.

#### **3.10.1 Nyaya Setu**

Nyaya Setu is the Government of Indiaâ€™s AI legal assistant, presented to help citizens understand legal processes, rights and next steps. The official site identifies it as a Department of Justice and Tele-Law Portal service [18]. Its interface is shown in Fig. 3.1.

24



<!-- Start of picture text -->
NYAYA SETU<br>Legal Assistant<br>Tutorial Home<br>â‘  nber 14454<br>+ New Query<br>Dashboard<br>Justice & Faimness<br>Department of Justice<br>Tele-Law Portal<br>(Toll Free No-14454)<br>00000<br>Feedback â˜…<br><!-- End of picture text -->

Figure 3.1: Nyaya Setu official interface

#### **Advantages**

- Provides voice and text input as a multilingual legal-information assistant.

- The official site links to Tele-Law (toll-free 14454).

- The site disclaimer states that AI-generated information is for knowledge purposes and directs personalised guidance to a qualified lawyer via Tele-Law.

#### **Limitations**

- Uploaded-document analysis is not described on the reviewed landing page.

- Section-level citations and follow-up context retention are not detailed on that page.

**Cost:** Not reported in the sources reviewed.

#### **3.10.2 National Consumer Helpline (NCH)**

NCH 2.0 is the Department of Consumer Affairs grievance platform under the â€œJago Grahak Jagoâ€ campaign. Consumers register a grievance, track it and upload supporting documents [10]. Its interface is shown in Fig. 3.2.

25



<!-- Start of picture text -->
A |A|AÂ± |Screen Reader | Skip to main content Language Selector Official logn Consumer login<br>Government of India<br>Department of Consumer Affairs A About Us Convergence Partners  Knowledge BaseImportant Links  Contact Site Map<br>National Consumer Helpline (NCH) 2.0<br>Our Redressal<br>We are here to solve your grievances 9<br>Register<br>Grievance â–  Register<br>Track Your<br>JAGO 2 Track Now<br>GRAHAK Grievance<br>JAGO<br>Upload<br>Upload<br>Documents<br><!-- End of picture text -->

Figure 3.2: National Consumer Helpline (NCH 2.0) interface

#### **Advantages**

- The home page offers Register Grievance, Track Your Grievance and Upload Documents.

- Provides consumer and official logins, a Convergence Partners menu and a Knowledge Base.

- Provides a language selector, font-size and screen-reader controls, and WhatsApp and phone buttons.

#### **Limitations**

- The provision that applies to the consumerâ€™s problem is not shown on the home page.

- Section-level citations and fact clarification are not described.

- What happens after registration is not described on the home page.

**Cost:** Not stated on the home page.

#### **3.10.3 e-Jagriti**

e-Jagriti is the Department of Consumer Affairs platform for filing and following cases before Consumer Commissions [11]. Its logo reads â€œe-Justice And Grievance Redressal through Information Technology and Innovationâ€. Its interface is shown in Fig. 3.3.

26



<!-- Start of picture text -->
DEPARTMENT OF CONSUMER AFFAIRS, MINISTRY OF CONSUMER AFFAIRS, FOOD & PUBUIC DISTRIBUTION | GOVERNMENT OF INDIA Skip to main content |  I I<br>CASE DETAILS CASE HISTORY/STATUS JUDGEMENT DISPLAY BOARD CAUSELIST LOGIN / SIGN UP<br>agit<br>e-Justice And Grievance Redressal through Information Technology and Innovation<br>Success Stories II +More<br>Seamless Complaint Filing All Over<br>India<br>Easy-to-use online complaint submission platform for citizens to report<br>issues and concerns to local government.<br>Main Case Types All Case Types<br>32,39,2645,99,707 26,39,557<br>Fled WIn Progress Disposed<br><!-- End of picture text -->

Figure 3.3: e-Jagriti interface

#### **Advantages**

- Menu items include Case Details, Case History/Status, Judgement, Display Board and Cause List.

- Provides login or sign-up, main and all case types, and success stories.

- Counts shown at capture were 32,39,264 filed, 5,99,707 in progress and 26,39,557 disposed.

#### **Limitations**

- Guidance on which provision or forum applies is not shown on the home page.

- Plain-language explanation and fact clarification are not described.

**Cost:** Not stated on the home page, and filing fees were not reviewed.

#### **3.10.4 AskCAB**

AskCAB is a chat-based AI legal assistant in which the user describes an everyday legal problem in plain words. Answers are marked as AI-assisted legal information and not legal advice [15]. Its interface is shown in Fig. 3.4.

27



<!-- Start of picture text -->
Q askcab.in/?utm_source=chatgpt.com   ï¿½ â˜†<br>askCAB Pricing FAQS Guides Log in Get Started<br>Your rights. Your questions.<br>A clearer way forward.<br>Make sense of everyday legal concerns. Ask a question, understand your<br>options, and take your next step.<br>AskCAB<br>Al legol assistant<br>Hello, how can I help you today?<br>Describe your problem in plain words. Your first answer is free, no sign-up needed.<br>My landlord is not returning my deposit  I got a legal notice. What should I do? My employer has not paid my salary<br>Typn oe toa ion<br>By asking, you agree to our Terms ond Privacy Policy. -assisted legal information, not legal advice.<br><!-- End of picture text -->

Figure 3.4: AskCAB interface

#### **Advantages**

- Offers a chat box with example problems such as a landlord deposit, a legal notice and unpaid salary.

- The first answer is free without sign-up.

- Provides legal guides, FAQs and an â€œAbout our sourcesâ€ page.

#### **Limitations**

- Consumer-specific procedure is not shown on the home page.

- The citation method and answer checking are not visible on the home page.

- Voice input, Malayalam and document upload are not shown.

**Cost:** First-answer access was observed, and pricing for further use was not verified.

#### **3.10.5 NyaySahay**

NyaySahay (â€œBharat Nyay Sahayâ€) is a free AI legal assistant for citizens that advertises plain-language answers with the applicable law and next steps, together with rights guides, a library and an office directory [16]. Its interface is shown in Fig. 3.5.

28



<!-- Start of picture text -->
å£ nyaysahay.in/?utm_source=chatgpt.com ï¿½â˜†<br>Bharat Nyay Sahay Ask Al Leam Get help English Sign in<br>JUSTICE.MADE EASY TO UNDERSTAND<br>connect with a licensed advocate. Read full diclaimer  I understand<br>PROJECT FOR THE PEOPLE OF INDIA<br>Ask any legal question.<br>In your lanÄŸuage.<br>r e â€” roee o es o É™d,  re  det   eon<br>clear answer, the exact law, and what to do today.<br>Ask a legal question â€“ e.g. "How o Ifile an FIR?" â‘£ English<br> Confidential Grounded in Indian law Free for citizens - forever<br>Police wn't file my FIR Landlord won't return deposit How do I file for divorce? Cheque bounced<br><!-- End of picture text -->

Figure 3.5: NyaySahay interface

#### **Advantages**

- Provides legal Q&A by typing or speaking, with a language selector.

- Answers are advertised with BNS, BNSS, BSA or Constitution provisions and next steps.

- Offers rights by situation, Act explainers, a document builder and NALSA links.

#### **Limitations**

- Follow-up context retention is not described.

- Uploaded-document analysis and Malayalam support are not listed on the homepage.

- â€œGrounded in Indian lawâ€ and â€œconfidentialâ€ are the siteâ€™s own claims and were not verified.

**Cost:** Advertised as free for citizens (not independently tested).

#### **3.10.6 Comparative Analysis of Existing Systems**

Table 3.3 compares the systems. â€œNot reported / not verifiedâ€ means that the reviewed sources do not state a feature. It is not evidence of absence.

29

Table 3.3: Comparison of Existing Systems with Neethi Mitra

|**System**|**Main**<br>**Advertised**<br>**Function**|**Not Verified / Lim-**<br>**itation**|**Relationship**<br>**to**<br>**Neethi Mitra**|
|---|---|---|---|
|Nyaya Setu [9,<br>18]|Voice/text legal-<br>information|Document analysis,<br>section-level|Government<br>legal-<br>information<br>service;|
||assistant;<br>Tele-<br>Law link|citations<br>and<br>follow-up retention<br>not detailed|Neethi<br>Mitra<br>plans<br>a focused consumer<br>workflow with cited<br>procedures|
|National|Register,<br>track|Provision-level|Official<br>grievance|
|Consumer|and<br>upload|explanation<br>and|channel; Neethi Mitra|
|Helpline [10]|consumer<br>grievances|section citations not<br>described|does<br>not<br>register<br>grievances|
|e-Jagriti [11]|Online<br>filing<br>and<br>tracking<br>of<br>Consumer<br>Commission<br>cases|Plain-language pro-<br>vision guidance and<br>fact clarification not<br>described|Formal<br>filing<br>stage;<br>Neethi Mitra is a first<br>informational step|
|AskCAB [15]|Chat<br>Q&A<br>on<br>everyday<br>legal problems;<br>guides<br>and<br>FAQs|Citation<br>checking,<br>voice<br>input,<br>Malayalam<br>and<br>document<br>upload<br>not visible; further<br>pricing not verified|Similar chat-style ac-<br>cess; consumer focus<br>and checked citations<br>are design intentions<br>to be tested|
|NyaySahay [16]|Typed/spoken<br>Q&A;<br>rights<br>guides,<br>document<br>builder<br>and<br>directory|Follow-up<br>retention, document<br>analysis<br>and<br>Malayalam support<br>not specified|Similar citizen focus;<br>no superiority claimed<br>without<br>comparative<br>testing|



30

|**System**|**Main**|**Not Verified / Lim-**|**Relationship**<br>**to**|
|---|---|---|---|
||**Advertised**<br>**Function**|**itation**|**Neethi Mitra**|
|Neethi<br>Mitra|Clarification,|Reviewed<br>corpus|Planned for consumer|
|(proposed)|retrieval, source<br>citations,|and<br>prototype<br>scope; performance|complaints<br>first,<br>within Indian central|
||checklists|and costs not yet|consumer<br>law<br>and|
||and<br>document|measured|reviewed<br>Kerala|
||explanation||service information|



#### **3.10.7 Advantages of Neethi Mitra (Planned)**

The following are design intentions. No advantage over any existing system is claimed before Phase II testing.

- **Source-grounded by design:** Answers are built from a reviewed official corpus with citation checks and abstention.

- **Targeted clarification:** Up to three fact-slot questions are asked before retrieval, with a stopping rule.

- **Checklist, not vague advice:** Ordered steps and an evidence checklist are provided for the matched procedure.

- **Works on your own paperwork:** Clause explanations sit beside the original excerpt of a permitted notice.

- **Language access:** Malayalam rendering uses the same source identifiers, and terms need human review.

- **Inspectable and testable:** A versioned source register and controlled baselines are used, and failures are reported.

#### **3.10.8 Applications of the Proposed System**

- **Consumer complaints:** A first informational answer, procedure steps and an evidence checklist.

31

- **Understanding consumer documents:** Plain-language explanation of permitted notices and agreements.

- **Malayalam-speaking users:** Reviewed Englishâ€“Malayalam output for selected scenarios.

- **Legal-aid and NGO desks, and government helpdesks:** Possible future use (not evaluated).

- **Other legal domains:** Cyber fraud, road accidents and property matters as future extensions.

32

# **Chapter 4**

# **PROBLEM ANALYSIS AND DESIGN METHODOLOGY**

Neethi Mitra is designed to give citizens source-linked legal information for consumer problems. The methodology builds a curated and versioned official-source corpus, classifies the userâ€™s issue, collects missing facts, retrieves evidence and generates a checked answer. The system consists of four modules, namely the Legal Knowledge Base, Situation Assessment, the Action and Guidance Engine, and the Document Simplifier. These are integrated through a language layer, a web interface and a FastAPI backend.

The query path uses a curated official-source corpus. Uploaded documents follow a separate, temporary path and never enter the retrieval index. Inadequate evidence leads to a qualified response or abstention, never an unsupported answer. Uploaded text is treated as data and never as instructions, and users are told about external API processing before any upload.

### **4.1 HIGH LEVEL DESIGN**

The High-Level Design (HLD) illustrates the overall workflow of Neethi Mitra, an AI-powered legal information platform. Users can submit legal queries or upload PDF documents in English or Malayalam through the web interface. The system identifies the userâ€™s issue and asks relevant clarification questions when necessary. It then retrieves relevant information from the legal knowledge base and generates source-supported procedural guidance using a Large Language Model (LLM). Users can also upload consumer-related documents to receive simplified explanations of legal clauses. The final response is presented in the userâ€™s preferred language, with source references wherever applicable.

Figure 4.1 presents the overall system architecture and the flow of information between its components. The diagram also illustrates the interaction between the four main modules, the retrieval system, the LLM API, and the data stores.

33



<!-- Start of picture text -->
Neethi Mitra - High-Level Design (HLD)<br>Numbered steps 1-10 trace the query-to-answer flow<br>Citizen Web interface<br>Query or upload Simple web UI,<br>English / Malayalam 10 calls FastAPI<br>Language layer (back end)<br>Queries, answers and uploads: ml â†” en<br>Knowledge base Assessment Guidance engine Doc simplifier<br>Official sources, Issue, fact slots, Evidence validation, Clause explanation,<br>versioned register up to 3 questions citations and source excerpts<br>safe abstention<br>W<br>Structure-aware retrieval LLM API<br>Sentence-Transformer + FAISS One versioned model<br>Versioned corpus store Temporary store<br>Uploaded text only<br>Source register FAISS index Metadata Deleted after use<br>URL, date, hash Section chunks Authority, version Never indexed<br>Data flow Storage read / write LLM API call<br><!-- End of picture text -->

Figure 4.1: High-Level Design (HLD) of Neethi Mitra

### **4.2 MODULES PROPOSED**

Neethi Mitra is divided into four modules. Each module has a defined purpose, input and output, and interaction with the other components.

#### **4.2.1 Module 1: Legal Knowledge Base**

This module builds the versioned and reviewed official-source corpus and the index used at query time.

**Input and Output:** The input comprises the Consumer Protection Act, 2019, its subordinate rules, and official procedural sources from the National Consumer Helpline, e-Jagriti, and the Kerala State Commission [10â€“14]

34

#### **Functionalities:**

- Collects sources from official repositories only and hashes each file.

- Parses documents with PyMuPDF and strips headers and footers.

- Creates structure-aware chunks (Act, section and clause, with provisos kept with the parent) and a fixed 500-token baseline with 50-token overlap for comparison only.

- Attaches metadata such as source ID, section, jurisdiction and version.

- Applies a review gate, in which a reviewer approves chunks before indexing.

- Embeds approved chunks only, with a Sentence-Transformer model.

**Source Register:** Each source is recorded with its URL, authority, jurisdiction, effective date where available, retrieval date, hash and review status. The guidance engine reads the register for citation checks.

**Tools:** PyMuPDF, Sentence-Transformer and FAISS.

Figure 4.2 illustrates the Legal Knowledge Base workflow, from collecting and cleaning official legal documents to reviewing, embedding and indexing the approved chunks with their associated metadata.

35



<!-- Start of picture text -->
Module 1- Legal Knowledge Base<br>Statutory sources Procedural sources<br>CPA 2019 and rules NCH, e-Jagriti, Kerala<br>Collect Source register<br>Official repositories only; hash each file URL<br>Authority<br>Parse and clean Jurisdiction<br>Effective date<br>PyMuPDF text; strip headers, footers<br>Retrieval date<br>Hash, review status<br>Structure-aware Fixed-size baseline<br>Act, section, clause; 500 tokens, 50 overlap<br>provisos stay with parent for comparison only<br>Attach metadata<br>Source ID, section, jurisdiction, version<br>Review gate<br>Reviewer approves before indexing<br>Embed chunks<br>Sentence-Transformer, approved chunks only<br>FAISS index + metadata sidecar Retrieval pipeline<br>Snapshot frozen before testing Used at query time<br>â†’ Data flow â†--â†’Register read / write LLM API call<br><!-- End of picture text -->

Figure 4.2: Module 1 â€“ Legal Knowledge Base

#### **4.2.2 Module 2: Situation Assessment**

This module classifies the issue and collects missing facts before retrieval.

**Input and Output:** The input is the English user message from the language layer. The output is a structured clarified query containing the issue, known, missing and uncertain facts, and the turns used.

#### **Functionalities:**

- An issue classifier decides whether the problem is a consumer complaint. Issues that are not covered trigger a fallback.

- The fact extractor records explicitly stated facts only, making no ungrounded inferences regarding transaction details.

- A sufficiency check examines whether the required slots are filled and how many turns remain.

36

- The module then asks one issue-specific slot question, sends the query, or marks gaps after three turns.

**Session Record:** Confirmed facts are kept, corrections replace earlier values, a new issue starts a new record, and missing or uncertain facts are marked.

**Clarification algorithm (summary):** Repeat the following. Extract stated facts. If all required slots are filled, retrieve. Otherwise, if fewer than three turns have been used, ask one slot question. Otherwise, mark the gaps and qualify the response or abstain.

Figure 4.3 illustrates the Situation Assessment workflow, including issue classification, fact extraction, the sufficiency check, clarification questions and the creation of a structured query for retrieval.



<!-- Start of picture text -->
Module 2 - Situation Assessment<br>User message<br>English, from Language layer<br>Issue classifier Fallback<br>Consumer complaint or other Issue not covered<br>Fact extractor Session fact record<br>Stated facts only; no inference Confirmed facts kept<br>Corrections replace old<br>Sufficiency check New issue, new record<br>Required slots filled? Turns left? Missing, uncertain marked<br>Ask question Send query Mark gaps<br>Issue-specific Enough facts: 3tuss uued :<br>slot question build query flag missing facts<br>Clarified query (structured) Retrieval pipeline<br>Issue, known / missing / uncertain facts, turns Then guidance engine<br>Data flow â†-â†’ Session record read / write<br><!-- End of picture text -->

Figure 4.3: Module 2 â€“ Situation Assessment

#### **4.2.3 Module 3: Action and Guidance Engine**

This module turns the clarified query and the retrieved passages into a source-linked and checked answer, or into a qualified response or abstention.

**Input and Output:** The input is the clarified query and the passages with metadata. The output is an English answer with source IDs, sent to the language layer.

37

#### **Functionalities:**

- An evidence check decides whether there is enough support for the issue.

- A prompt builder assembles the facts, passages, a JSON procedure template and an output schema.

- A draft is generated through the LLM API, with steps, a checklist and source IDs for each claim.

- Three layers of citation checking are applied, as described in Table 4.1.

- The final answer is a source-cited response, or a qualified or abstained response when evidence is weak or checks fail.

Table 4.1: Three-layer citation checking

|**Layer**|**Implementation**|**What It Establishes**|
|---|---|---|
|Citation<br>existence|Check source IDs and section<br>identifiers against the register|The cited provision exists in<br>the indexed snapshot|
|Traceability and<br>currency|Link each claim to an excerpt,<br>jurisdiction and reviewed ver-<br>sion|The user can inspect the evi-<br>dence and its date|
|Claim support|Support screening, then assess-<br>ment with reviewed human la-<br>bels|Whether the excerpt actually<br>supports the statement|



Layer 3 relies on human labels, because a similarity score or a valid section number does not by itself show support.

Figure 4.4 illustrates the Action and Guidance Engine workflow, from evidence verification and prompt construction to LLM-based draft generation, citation checks and the delivery of a supported answer or a qualified response.

38



<!-- Start of picture text -->
Module 3 â€“ Action and Guidance Engine<br>Clarified query Relevant passages<br>Facts, missing flags With metadata<br>Evidence check<br>Enough support for the issue?<br>Prompt builder Procedure templates<br>Facts, passages, template, output schema JSON, per issue<br>Generate draft LLM API<br>Steps, checklist; each claim has source IDs One versioned model<br>Citation checks<br>Source register<br>1 Cited source exists in register Source IDs, versions<br>2 Excerpt, jurisdiction, version linked<br>Reviewed snapshot<br>3 Support screening<br>Qualified/ abstain Final answer<br>Weak evidence or Steps, checklist,<br>failed checks source citations<br>English answer with source IDs<br>To Language layer, then user<br>Data flow Register read LLM API call<br><!-- End of picture text -->

Figure 4.4: Module 3 â€“ Action and Guidance Engine

#### **4.2.4 Module 4: Document Simplifier**

This module explains an uploaded document clause by clause beside the original excerpt, using temporary storage only.

**Input and Output:** The input is an uploaded digital PDF. The output is a side-by-side view of excerpt and explanation, plus grounded Q&A, with Malayalam output through the language layer (English output skips translation).

**Functionalities:**

- An upload gate accepts digital PDFs only and shows an API-use notice.

- PyMuPDF extracts the text, and garbled or empty text is rejected.

- A language check detects Malayalam or English, and Malayalam text is translated to English.

39

- A clause splitter assigns clause IDs and keeps original excerpts.

- A plain-language explanation is generated, treating the text as data only.

- A meaning check verifies that parties, dates and amounts are kept.

- Grounded Q&A uses the uploaded text only.

- The document is explicitly deleted and a minimal log is kept.

The module never touches the retrieval index. Legal validity and outcome prediction remain outside the task. OCR for scanned documents is added only after extraction checks and a small scanned-document pilot.

Figure 4.5 illustrates the Document Simplifier workflow, including PDF validation, text extraction, language handling, clause separation, explanation generation, meaning verification and temporary document deletion.



<!-- Start of picture text -->
Module 4 - Document Simplifier<br>Uploaded PDF<br>From Web Interface<br>Upload gate<br>Digital PDF only; API-use notice<br>Extract and check Reject file<br>PyMuPDF; reject garbled text Garbled or empty text<br>Language check<br>Malayalam or English text?<br>Skip translation Translate to English Language layer<br>English text: use as is Malayalam text only Back-end translation<br>Clause splitter Temporary store<br>Clause IDs; keep original excerpts Ephemeral; never indexed<br>Explain clause LLM API<br>Plain language; text is data only One versioned model<br>Meaning check<br>Parties, dates, amounts kept?<br>Side-by-side view Grounded Q&A<br>Excerpt + explanation Uploaded text only<br>Output to Language layer<br>Malayalam only; English skips<br>Delete document<br>Explicit deletion; minimal log<br>Data flow Store read / write LLM API call<br><!-- End of picture text -->

Figure 4.5: Module 4 â€“ Document Simplifier

40

### **4.3 ALGORITHMS / TECHNOLOGIES PROPOSED**

#### **4.3.1 Structure-Aware Retrieval (H1)**

Table 4.2 compares the fixed-size baseline (B1) with the structure-aware variant (B2) [3].

Table 4.2: Fixed-size baseline versus structure-aware retrieval

|**Fixed-Size Baseline(B1)**|**Structure-Aware Variant(B2)**|
|---|---|
|Split at 500 tokens with 50-token<br>overlap|Split by Act, section and clause bound-<br>aries|
|Retain source metadata for a fair<br>comparison|Keep provisos and exceptions with the<br>parentprovision where feasible|
|Retrieve under the same 2,500-token<br>evidence budget|Create linked child chunks for long<br>sections and recoverparent context|
|Measure relevance on labelled evi-|Check<br>cross-references<br>and<br>include|
|dence spans|linked context when required|



The token budget is counted with the generatorâ€™s tokenizer for both variants. Chunk size and top- _k_ are tuned on development data and then frozen. Sentence-Transformer embeddings of approved chunks are searched with FAISS, together with a metadata sidecar. Evidence recall is the primary retrieval measure.

#### **4.3.2 Targeted Clarification with a Stopping Rule (H2)**

The system extracts only stated facts and records known, missing and uncertain facts. It asks relevant issue-specific questions about, for example, the product or service, the transaction date, the sellerâ€™s response and the desired remedy. It stops after three turns. When enough facts are available it retrieves. If essential facts remain missing, it qualifies the response or abstains.

#### **4.3.3 Document Simplification and Englishâ€“Malayalam Access**

Malayalam queries are translated into English for retrieval, while preserving names, dates, amounts and the original query. An English evidence-grounded answer is generated first and then rendered in Malayalam with the same source identifiers. A bilingual reviewer checks a 20-scenario test subset for meaning, terminology and procedural consistency. These 20 Malayalam scenarios are paired translations of held-out English cases and not 20 additional independent cases. Document explanation is evaluated on 12 permitted or

41

synthetic documents (4 development and 8 held-out) for omissions, contradictions and readability [6].

#### **Technologies and Frameworks**

- **Python and FastAPI:** Backend, session facts, excerpt links and explicit uncertainty.

- **PyMuPDF:** Text extraction from digital PDFs.

- **Sentence-Transformer and FAISS:** Embeddings and similarity search with a metadata sidecar.

- **One versioned LLM API:** Generation, query handling and clause explanation. The exact model is selected after a small development pilot.

- **JSON templates:** Procedure templates and a stable output schema with traceable claims.

- **Ephemeral storage:** Temporary documents with explicit deletion and minimal logs.

### **4.4 WORKED EXAMPLE: A DEFECTIVE ONLINE PURCHASE**

Table 4.3 illustrates the intended workflow. It is an illustrative design example and not a system output.

Table 4.3: Illustrative interaction for a defective online purchase

|**Stage**|**Illustrative Interaction**|
|---|---|
|Initialquery|â€œTheproduct I ordered online is defective. What can I do?â€|
|Clarification|â€œWhen did you receive it, and what response have you received<br>from the seller?â€|
|Updated facts|The user supplies the date and the sellerâ€™s response; unknown<br>facts staymarked as unknown.|
|Proposed output|A source-linked explanation, applicable procedure options and<br>a reviewed evidence checklist.|



Checklist candidates are the invoice, the order record, defect evidence and correspon-

dence. The exact guidance depends on the reviewed sources and the facts.

42

### **4.5 EVALUATION DESIGN**

#### **4.5.1 Controlled Baseline Comparisons**

All core variants share one corpus snapshot, model, templates, generation settings and

evidence budget. Table 4.4 lists the variants and the purpose of each comparison.

Table 4.4: Controlled baseline variants

|**Variant**|**Retrieval**|**Clarification**|**Purpose**|
|---|---|---|---|
|B0: No retrieval|None|None|Secondary<br>grounding<br>reference|
|B1: Basic RAG|Fixed-size chunks|None|Core baseline|
|B2: Structure-aware<br>RAG|Section-linked<br>chunks|None|B2 vs B1 tests H1|
|B3: Proposed work-<br>flow|Same as B2|Up to 3 turns|B3 vs B2 tests H2|
|B2 + matched facts|Same as B2|B3â€™s final facts<br>given|Separates facts from di-<br>alogue|



H2 uses its 30 incomplete-fact test cases, and user replies follow a fixed script.

#### **4.5.2 Evaluation Set: 80 Frozen Scenarios**

Scenario families stay in one partition, and test cases never enter the index. Incompletefact cases carry the most weight because they test H2. Table 4.5 shows how the 80 scenarios are divided between the development and held-out test sets.

Table 4.5: Planned frozen evaluation set

|**Scenario Type**|**Development**|**Held-out Test**|**Total**|
|---|---|---|---|
|Clear,in-scopequestions|8|12|20|
|Incomplete facts / follow-ups|10|30|40|
|Out-of-scope / insufficient evidence|4|6|10|
|Conflictingfacts / misleadinginput|3|7|10|
|**Total**|**25**|**55**|**80**|



A legal-domain reviewer, committed before Phase II, approves the evidence spans, required steps and abstention labels. Prompts, versions and settings are frozen. Repeats 2â€“3 are scored automatically to measure run-to-run variation.

#### **4.5.3 Metrics**

Table 4.6 lists the measure and evaluation unit for each dimension.

43

Table 4.6: Evaluation metrics

|**Dimension**|**Measure**|**Evaluation Unit**|
|---|---|---|
|Retrieval|Evidence recall within a 2,500-<br>token budget|Relevant section or procedure<br>span|
|Answer ground-<br>ing|Supported-claim rate and cita-<br>tion validity|Each checkable factual / proce-<br>dural claim|
|Procedure qual-<br>ity|Required-step<br>coverage<br>and<br>critical-error count|Reviewed procedure checklist|
|Fallback|Correct abstention and unneces-|Answerable vs unanswerable|
|behaviour|saryrefusal|scenario|
|Practical use|Median / p95 latency, cost and<br>clarityrating|Full interaction and individual<br>answer|



All variants are scored under one rubric. Correct supported coverage is tracked so that short answers or blanket refusals cannot inflate performance.

#### **4.5.4 Analysis Plan and Decision Rules**

- **Primary outcomes:** For H1, evidence recall of B2 vs B1 on answerable held-out cases. For H2, required-step coverage of B3 vs B2 on the 30 incomplete-fact cases.

- **Test and effect size:** Wilcoxon signed-rank test on per-scenario paired differences from repeat 1, with the median paired difference and a 95% bootstrap confidence interval.

- **Unsupported claims:** The change is reported with its 95% confidence interval. A non-significant result does not show that there is no increase. If the interval is too wide, H2 is inconclusive.

- **Unit of analysis:** The scenario. Three repeats of 30 H2 scenarios remain 30 observations and not 90.

- **Independent scoring:** Two blinded reviewers score repeat 1, giving 220 core outputs plus 30 matched-facts outputs, that is 250 outputs and 500 ratings. Agreement is reported and disagreements are adjudicated.

If expert time is limited, trained student reviewers may score against expert-approved labels. Legal expertise is still required for the labels.

44

#### **4.5.5 Scoring Rubric**

Table 4.7 gives the operational definition of each measure.

Table 4.7: Operational definitions of the measures

|**Measure**|**Operational Definition**|
|---|---|
|Evidence recall|Gold evidence units recovered within the first 2,500 retrieved<br>tokens divided by all gold units; chunks map to stable<br>evidence IDs.|
|Supported-claim<br>rate|Supported claims divided by checkable claims (N/A if none);<br>omitted required claims are counted separately.|
|Step completeness|Required applicable steps present divided by all required<br>applicable steps;wrong-order and critical errors are counted.|
|Abstention|Correct refusals on unanswerable cases and unnecessary<br>refusals on answerable cases,reported separately.|
|Human<br>quality<br>rubric|0 = incorrect / missing; 1 = partial; 2 = complete and<br>supported;critical errors are marked separately.|



Raw counts and scenario-level intervals are reported, and failures and negative findings are retained. All of this is a plan. No accuracy, recall, latency or cost value exists yet, and none is claimed.

### **4.6 FEASIBILITY STUDY**

#### **Technical Feasibility**

The project is feasible as a scoped software prototype using a web UI, PDF parsing, a FAISS index and one LLM API. Risk is controlled by keeping one domain and a small corpus, with modular ingestion, retrieval and generation components.

#### **Operational Feasibility**

A web prototype can demonstrate clarification, citations, checklists and document explanation. Only permitted or synthetic documents are used. A legal-information disclaimer is shown, and logs are kept minimal.

#### **Economic Feasibility**

The system is software-only and uses student laptops with mostly free or open-source tools, so no hardware purchase is needed. No budget is guessed. The component-wise costs

45

of LLM API use, hosting and optional OCR will be measured in a pilot, and any figures given before then are estimates and not actuals.

#### **Data Feasibility**

Official statutes and procedures are public [12â€“14], but no labelled dataset exists for this task. A source register with hashes, a reviewed snapshot and a newly prepared reviewed scenario set address this gap.

Success depends on source quality, reviewer access and completion of the core workflow.

### **4.7 SYSTEM REQUIREMENTS**

#### **4.7.1 Hardware Requirements**

No hardware is required beyond development laptops. Cloud or API resources, if used, are measured in the pilot.

#### **4.7.2 Software Requirements**

The proposed software stack is summarised in Table 4.8.

Table 4.8: Proposed software requirements

|**Layer**|**Initial**<br>**Implementation**<br>**Choice**|**Design Requirement**|
|---|---|---|
|Interface and API|Simple web interface +<br>Python FastAPI|Session facts, excerpt links,<br>explicit uncertainty|
|Parsing and retrieval|PyMuPDF<br>+<br>Sentence-<br>Transformer + FAISS|Metadata sidecar, inspectable<br>evidence|
|Generation and tem-<br>plates|One versioned LLM API +<br>Python + JSON templates|Stable output schema, trace-<br>able claims|
|Temporary documents|Ephemeral<br>storage,<br>ex-<br>plicit<br>deletion,<br>minimal<br>logs|Uploaded text is data, never<br>instructions|



The exact model is chosen after a small development pilot. Users are told about external API processing before any upload.

46

#### **4.7.3 Data and Sources Identified**

**Statutory sources:** Relevant provisions of the Consumer Protection Act, 2019 and applicable rules from official repositories [12,13].

**Procedural sources:** Department of Consumer Affairs, National Consumer Helpline and e-Jagriti instructions [10,11], and Kerala State Commission information [14].

**Coverage and versioning:** For each source the register stores the URL, authority, jurisdiction, effective date where available, retrieval date, hash and review status. A reviewed snapshot of the corpus is frozen before testing. Web references are re-verified before submission, and specific provisions and pages are logged before indexing.

**Evaluation data:** The 80-scenario benchmark and the 12-document set for document explanation are prepared and reviewed in Phase II.

#### **4.7.4 Data to Be Visualised in Phase II**

Evidence recall, supported-claim rate, step coverage, latency and cost per variant will be reported, with confidence intervals and failure cases.

47

# **Chapter 5**

# **PROJECT PLANNING AND SCHEDULING**

Project planning and scheduling support the systematic development of Neethi Mitra. Phase I (project design) covers topic finalisation, literature survey, system study, methodology design and reporting. Phase II covers implementation and evaluation. The plan may be revised according to reviewer availability, source quality and project evaluation deadlines.

### **5.1 PROJECT PLAN**

#### **Phase I Schedule**

The Phase I project design period runs from 01/06/2026 to 30/10/2026.

Table 5.1: Phase I schedule

|**Sl. No**|**Activity**|**Period**|
|---|---|---|
|1|Team Finalization|01/06 â€“ 07/06|
|2|Topic Search and Discussion|08/06 â€“ 21/06|
|3|Topic Presentation and Finalization|22/06 â€“ 05/07|
|4|Literature Survey|06/07 â€“ 09/08|
|5|System Studyand Formulation of Objectives|10/08 â€“ 23/08|
|6|Interim Presentation|15/09|
|7|Design Methodologyand Planning|01/09 â€“ 10/10|
|8|Report and PPT Presentation|11/10 â€“ 24/10|
|9|Final Presentation and Report Submission|27/10 â€“ 30/10|



The activities and their periods are listed in Table 5.1, and the schedule is shown graphically in Fig. 5.1.



<!-- Start of picture text -->
Task name June 2026 July 2026 August 2026 September 2026 October 2026<br>1-7 8-14 15-2122-2829-.30 1-5 6-12 13-19 20-26 27-31 1-2 3.9 10-16 17-23 24-31 1.6 213 122 122 101415 155 11-5 11 1<br>(1w) (2w) (3w) (4w) (5w) (6w) (7w) (8w) (9w) (mOI) (11w)(12w)(13w)(14w)(15w)(mOz) (M6I) (M8I) (Mâˆ I) (M9I)(21w) (22w) (23w) (24w) (25w)<br>Project Design Phase Project Design Phase 01/06/2026-31/10/2026<br>Team Finalization 01/06-07/06<br>Topic Search and Discussion 08/06-21/06<br>Topic Presentation and Finalization 22/06-05/07<br>Literature Survey 06/07-09/08<br>System Study and Formulation of 10/08-23/08<br>Objectives<br>Interim Presentation 15/09<br>Design Methodology and Planning 01/09-10/10<br>Report and PPT Presentation 11/10-24/10<br>Final Presentation and Report 27/10-<br>Submission 30/10<br><!-- End of picture text -->

Figure 5.1: Gantt chart of the Phase I project design schedule

48

#### **Status at the End of Phase I**

Phase I has completed the problem definition, the survey of eight works, the architecture (HLD and four module designs), the identification of official sources and the evaluation protocol. Implementation, corpus indexing, baselines and scored results are not yet done. No simulation, proof of concept or baseline result is claimed.

#### **Phase II Plan with Acceptance Gates**

Phase II is planned as a ten-week sequence, with report chapters drafted alongside each work package from Week 3. The weeks are to be mapped onto S8 dates. Scanned-document OCR or another domain is attempted only after the core evaluation. Table 5.2 gives the work packages and the acceptance gate for each.

Table 5.2: Phase II plan with acceptance gates

|**Weeks**|**Work Package**|**Acceptance Gate**|
|---|---|---|
|1â€“2|Freeze scope, corpus and develop-<br>ment cases|Reviewed<br>register;<br>expert-<br>approvedgold labels|
|3â€“4|Implement B1 and B2; draft method-<br>ologychapter|Inspect evidence and tune on<br>development cases|
|5â€“6|Add clarification, templates and ci-<br>tation checks; build the document<br>module inparallel|End-to-end<br>workflow,<br>logged<br>failures and excerpt display|
|7|Add Malayalam workflow and freeze<br>configuration|Bilingual review of a sample;<br>settings frozen|
|8â€“9|Run all variants; blinded scoring;<br>error analysis|500 ratings with agreement; re-<br>sults chapter drafted|
|10|Protected buffer|Absorbs slippage; otherwise final<br>review of report and demo|



#### **Planned Demonstration**

- A consumer scenario in English with fact clarification and a source-linked answer.

- Evidence excerpts, citation checks and abstention on an out-of-scope case.

- A side-by-side explanation of a permitted or synthetic consumer notice.

- A Malayalam rendering of a reviewed scenario.

- A baseline comparison of B1, B2 and B3 with intervals, including failures.

49

#### **Resource and Task Identification**

Table 5.3 lists the resources required and the expected output for each task.

Table 5.3: Project tasks and required resources

|**Task**|**Resources Required**|**Expected Output**|
|---|---|---|
|Source register and<br>corpus|Official repositories, PyMuPDF,<br>reviewer|Reviewed<br>register;<br>labelled evidence spans|
|Retrieval pipelines|Python,<br>Sentence-Transformer,<br>FAISS|B1 and B2 pipelines; run<br>logs|
|Clarification<br>and<br>guidance|LLM<br>API,<br>JSON<br>templates,<br>source register|B3<br>workflow;<br>citation-<br>checked answers|
|Interface and docu-<br>ment module|FastAPI,<br>simple<br>web<br>UI,<br>PyMuPDF|Web UI; document mod-<br>ule;Malayalam subset|
|Evaluation|Frozen scenarios, two blinded<br>reviewers,<br>legal-domain<br>reviewer|Scored outputs, agreement<br>and error analysis|
|Documentation|Report and presentation tools|Final report and demon-<br>stration|



### **5.2 TASK ALLOCATION**

The tasks are allocated among the team members as shown in Table 5.4. The module leads are proposed, and all members share integration and evaluation under the guidance of Dr. N. Vishwanath.

Table 5.4: Resource-wise Task Allocation

|**Sl. No**|**Task**|**Allocated Resource**|
|---|---|---|
|1|Corpus, source register and evidence labels;<br>extraction, metadata and citation audits (Weeks<br>1â€“2,audits Weeks 5â€“6)|Mohammed Ziyan P M|
|2|Chunking and retrieval variants (B1,<br>B2);<br>retrieval experiments and run logging (Weeks<br>3â€“4,runs Weeks 8â€“9)|Rohith Raj|
|3|Generation,<br>clarification and session facts;<br>prompt control, fallback and dialogue tests<br>(Weeks 5â€“6)|Sahishnu Sathyarthy|
|4|Web interface and document simplification;<br>Malayalam workflow, latency and usability<br>records(Weeks 5â€“7,usabilityWeeks 8â€“9)|Sanjay Sudheer|
|5|Backend, integration, blinded scoring, error<br>analysis,report and demonstration|All team members|



50

# **Chapter 6**

# **CONCLUSION**

This chapter presents the conclusion of Phase I of Neethi Mitra, an AI-powered legal information platform. Phase I delivers a focused and testable research design. Neethi Mitra will study how retrieval structure and targeted clarification affect evidence-linked consumer guidance. The capabilities described are planned, and none is implemented or validated yet. The main outcomes of the design are as follows.

- **A focused, testable question:** Do structure-aware retrieval and targeted clarification improve source-supported procedural answers (H1 and H2)?

- **Official-source traceability:** A versioned source register and three-layer citation checks are designed to link each claim to its evidence.

- **Four modules, one HLD:** The Legal Knowledge Base, Situation Assessment, the Action and Guidance Engine and the Document Simplifier work through a language layer, a web interface and a FastAPI backend.

- **Controlled comparisons:** Baselines B0â€“B3 and a matched-facts control are compared on a frozen 80-scenario set.

- **Bounded extensions:** Document explanation and Malayalam access receive separate, bounded evaluations.

The social relevance of the project lies in making official consumer legal information more understandable and traceable, in line with the aims of SDG 16 and SDG 10. This is a motivation and not a measured outcome. The practical value of the system depends on the quality of the official sources, access to reviewers and completion of the core workflow. The answers apply only to the reviewed snapshot, a small benchmark and limited reviewers cannot establish population-wide reliability, and no guarantee of legal correctness is made. Neethi Mitra provides general legal information and not legal advice.

Phase II will implement the consumer-domain prototype, the versioned corpus, the scenario benchmark and the baselines. It will report whether H1 and H2 hold, including failures and uncertainty, and negative findings will be retained.

51

# **Chapter 7**

# **SCOPE OF FUTURE STUDY**

Neethi Mitra has scope for several extensions once the core evaluation is complete. The first is scanned-document OCR, which will be added only after digital-PDF extraction has been validated and a small scanned-document pilot has been carried out. The second is coverage of further legal domains, namely cybercrime and online fraud, road accidents and property matters, each with its own source register, procedure templates and reviewed scenarios. The third is broader statutory and state coverage beyond the Indian central consumer framework and the Kerala service information reviewed in Phase I.

Language access can also be extended. The reviewed Malayalam subset can be widened into a fuller Englishâ€“Malayalam workflow with more scenarios and further bilingual review. Other Indian languages could follow, supported by terminology review.

Further evaluation is also needed. A larger benchmark with more reviewers would give stronger reliability estimates. A repeatable protocol would allow the prototype to be compared with external services, which are not compared in this project. Cost and latency measured in the Phase II pilot would show whether the approach is practical at scale. Possible future deployments at legal-aid and NGO desks or government helpdesks may be explored, subject to evaluation with real users. Funding avenues and a conference or workshop publication based on the Phase II findings, including negative findings, are also possible.

52

# **REFERENCES**

- [1] S. Gupta, V. Agrawal, Y. Negi, S. Karunanithi, and A. Balakrishnan, â€œReducing Hallucinations in Legal AI: A Retrieval-Augmented Generation-Based Model for Accurate Legal Guidance,â€ _IEEE Access_ , vol. 14, pp. 44451â€“44463, 2026, doi: 10.1109/ACCESS.2026.3675624.

- [2] W. Zhang, H. Shen, T. Lei, Q. Wang, D. Peng, and X. Wang, â€œGLQA: A GenerationBased Method for Legal Question Answering,â€ in _Proc. Int. Joint Conf. Neural Networks (IJCNN)_ , 2023, pp. 1â€“8, doi: 10.1109/IJCNN54540.2023.10191483.

- [3] A. Fadillah, N. Athahirah, and K.-T. Lai, â€œChunking Strategy for Retrieval Augmented Generation in Regulation Documents,â€ in _Proc. IEEE Int. Conf. Consumer Electronics â€“ Taiwan (ICCE-Taiwan)_ , 2024, doi: 10.1109/ICCE-Taiwan62264.2024.10674113.

- [4] V. Vinayak and J. C., â€œConsumer Complaints Classification Using Deep Learning & Word Embedding Models,â€ in _Proc. IEEE Int. Conf. Computing, Communication and Networking Technologies (ICCCNT)_ , 2023, doi: 10.1109/ICCCNT56998.2023.10307286.

- [5] C. Christopher, S. R., T. K. Selvi, S. Pandi, R. Meena, and N. Venkatachalam, â€œAIBased Legal Support System for Empowering Consumer Justice,â€ in _Proc. IEEE IITCEE_ , 2026, doi: 10.1109/IITCEE67948.2026.11394311.

- [6] K. Harikrishnan, M. Malathi, and K. B. Sundharakumar, â€œTopic-Driven Contractual Language Understanding and Summarization: An Integrated Approach for Simplifying Legal Documents,â€ in _Proc. IEEE 4th Int. Conf. Intelligent Technologies (CONIT)_ , 2024, pp. 1â€“6, doi: 10.1109/CONIT61985.2024.10627025.

- [7] F. Mubeen, A. Mehdi, Md. A. Haque, M. Z. M. Nomani, and N. S. Uddin, â€œRedefining legal access: a RAG-based AI system for Indian law,â€ _Human-Intelligent Systems Integration_ , vol. 7, no. 1, pp. 87â€“98, 2025, doi: 10.1007/s42454-025-00086-8.

- [8] S. Ganatra _et al._ , â€œGrahak-Nyay: Consumer Grievance Redressal through Large Language Models,â€ in _Proc. 1st Workshop on NLP for Empowering Justice (JUST-NLP 2025)_ , 2025, pp. 53â€“72, doi: 10.18653/v1/2025.justnlp-main.7.

53

- [9] Press Information Bureau (MeitY), â€œAnnouncement of Nyaya Setu and mascot DISHIKA at the DISHA programme,â€ Mar. 31, 2026. [Online]. Available: `https: //www.pib.gov.in/PressReleasePage.aspx?PRID=2247310`

- [10] Department of Consumer Affairs, Government of India, â€œNational Consumer Helpline.â€ [Online]. Available: `https://consumerhelpline.gov.in/` .

- [11] Department of Consumer Affairs, Government of India, â€œe-Jagriti platform.â€ [Online]. Available: `https://e-jagriti.gov.in/` .

- [12] India Code, official statutory repository. [Online]. Available: `https://www. indiacode.nic.in/` .

- [13] Legislative Department, Ministry of Law and Justice, Government of India. [Online]. Available: `https://legislative.gov.in/` .

- [14] Kerala State Consumer Disputes Redressal Commission, Civil Supplies Department, Government of Kerala. [Online]. Available: `https://civilsupplieskerala.gov. in/index.php/content/index/cdrc` .

- [15] AskCAB. [Online]. Available: `https://askcab.in/` .

- [16] NyaySahay (Bharat Nyay Sahay). [Online]. Available: `https://nyaysahay.in/` .

- [17] United Nations, â€œThe 17 Sustainable Development Goals.â€ [Online]. Available: `https://sdgs.un.org/goals` .

- [18] Department of Justice, Ministry of Law and Justice, Government of India, â€œNyaya Setu â€“ Legal Assistant / Tele-Law Portal.â€ [Online]. Available: `https://nyayasetu.doj. gov.in/` .

54
