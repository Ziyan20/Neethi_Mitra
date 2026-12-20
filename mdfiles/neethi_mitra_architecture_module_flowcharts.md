# Neethi Mitra – System Architecture & Module Flowcharts

---

## Module 1 – Legal Knowledge Base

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

---

## Module 2 – Situation Assessment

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

---

## Module 3 – Action and Guidance Engine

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

---

## Module 4 – Document Simplifier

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

## Neethi Mitra – High-Level Design (HLD)

*Numbered steps 1–10 trace the query-to-answer flow.*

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

Flow Summary (Steps 1–10):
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