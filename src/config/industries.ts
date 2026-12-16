export type IndustryPillar = "data" | "intelligence" | "engineering";

export type IndustryCapability = {
  pillar: IndustryPillar;
  title: string;
  body: string;
  availability: "First release" | "Later";
};

export type UseCase = {
  id: string;
  title: string;
  challenge: string;
  approach: string;
  capabilities: string;
  value: string;
  pillar: IndustryPillar;
  availability: "First release" | "Later";
  href: string;
};

export type Industry = {
  slug: string;
  title: string;
  summary: string;
  applications: readonly [string, string, string];
  introduction: string;
  challenges: readonly { title: string; body: string }[];
  capabilities: readonly IndustryCapability[];
  useCases: readonly UseCase[];
  limit: string;
};

export const industryDivisions = [
  {
    key: "data" as const,
    href: "/services/data",
    title: "AI Data Infrastructure",
    short: "Data",
    body: "Collection, annotation, classification, quality review, human feedback, and training-data preparation. The result is reviewed data, not a trained model.",
  },
  {
    key: "intelligence" as const,
    href: "/services/intelligence",
    title: "AI Model Training & Evaluation",
    short: "Evaluation",
    body: "Human evaluation is available now. Training, fine-tuning, benchmarking, and research are scoped when a model, a dataset, and a result can be named. This is not a foundation-model training platform.",
  },
  {
    key: "engineering" as const,
    href: "/services/engineering",
    title: "Enterprise AI Engineering",
    short: "Engineering",
    body: "Custom applications, agents, retrieval over authorized documents, integrations, workflow automation, and deployment, delivered as projects.",
  },
] as const;

export const industries = [
  {
    slug: "healthcare",
    title: "Healthcare and life sciences",
    summary: "Review clinical and research text, score model answers, and build document workflows a team can approve.",
    applications: ["Clinical document review", "Evaluation of model answers", "Research workflows"],
    introduction:
      "Healthcare and life-sciences teams use Americantriangle to prepare records, judge model answers, and build workflows around documents they are allowed to use. Image annotation and a training run are discussed when that work is in scope.",
    challenges: [
      { title: "Records in more than one format", body: "Notes, reports, and study documents need a shared set of fields before anyone extracts them." },
      { title: "Answers that need a second look", body: "A model reply is useful when someone scores it against criteria the team has approved." },
      { title: "Work that still needs a person", body: "Intake, routing, and research lookup can be drafted by a system and released only after review." },
      { title: "Material the organization controls", body: "The project names the documents and the handling rule before the work starts." },
    ],
    capabilities: [
      {
        pillar: "data",
        title: "Clinical and research text",
        body: "People label, classify, or extract text against a schema the project approves. A different person can review the work.",
        availability: "First release",
      },
      {
        pillar: "data",
        title: "Human feedback",
        body: "People compare model answers about the approved material. The record is the preference set, not a training run.",
        availability: "First release",
      },
      {
        pillar: "data",
        title: "Medical image annotation",
        body: "Image and video annotation can be specified. Those formats are not a current service.",
        availability: "Later",
      },
      {
        pillar: "intelligence",
        title: "Evaluation of model answers",
        body: "People score outputs against written criteria. The score stays with the submission.",
        availability: "First release",
      },
      {
        pillar: "intelligence",
        title: "Training or a research study",
        body: "A training or research engagement names the model, the dataset, and the result to record. Preparing examples is a separate data service.",
        availability: "Later",
      },
      {
        pillar: "engineering",
        title: "Document and research workflows",
        body: "A research assistant or an administrative workflow is delivered as a project, with approval where the design requires it.",
        availability: "First release",
      },
    ],
    useCases: [
      {
        id: "medical-documents",
        title: "Clinical document review",
        challenge: "Clinical and research text arrives in different formats, and the team needs the same fields pulled from each document.",
        approach: "Name the documents, the fields, and the handling rule. People extract or classify against that schema, and a different person reviews the work.",
        capabilities: "Annotation, classification, and quality review of text.",
        value: "A reviewed document set the organization can trace to the source and the reviewer.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "clinical-evaluation",
        title: "Evaluation of model answers",
        challenge: "A team wants model replies judged against criteria it wrote, without treating the score as a clinical result.",
        approach: "Approve the rubric. People score the outputs. The score stays with the submission.",
        capabilities: "Human evaluation of model outputs.",
        value: "A documented score against the criteria the team approved.",
        pillar: "intelligence",
        availability: "First release",
        href: "/services/data/evaluation",
      },
      {
        id: "medical-images",
        title: "Medical image annotation",
        challenge: "Imaging work needs an agreed label set before anyone marks a study.",
        approach: "Describe the images, the labels, and the review rule. Annotation starts when that format is in scope.",
        capabilities: "Image annotation is discussed as a data engagement. It is not a current service.",
        value: "A written annotation brief the organization can use when the format is in scope.",
        pillar: "data",
        availability: "Later",
        href: "/services/data",
      },
      {
        id: "research-assistance",
        title: "Research workflows",
        challenge: "Researchers need to find and summarize material they are allowed to use, and to see who released the answer.",
        approach: "The assistant is limited to an authorized set of documents and cites its sources. A person approves the output where the design requires it.",
        capabilities: "A custom application or agent, with retrieval over authorized documents.",
        value: "A workflow the team can inspect, including the sources and the approval.",
        pillar: "engineering",
        availability: "First release",
        href: "/services/engineering/applications",
      },
    ],
    limit: "Text, evaluation, and application projects can be commissioned now. Image annotation and a training run are scoped separately.",
  },
  {
    slug: "financial-services",
    title: "Financial services",
    summary: "Classify filings and account records, review model outputs, and build internal reporting workflows.",
    applications: ["Document and record classification", "Review of model outputs", "Reporting workflows"],
    introduction:
      "Financial teams use Americantriangle to prepare documents and records, score what a model extracted, and build internal workflows with a named approval. The work follows the labels and the rules the organization writes down.",
    challenges: [
      { title: "Filings that mix tables and prose", body: "Statements, contracts, and messages need the fields in scope named before anyone extracts them." },
      { title: "Categories the business already uses", body: "Transactions and accounts should use the organization's label set, not a label invented for a single reply." },
      { title: "Outputs that enter a review path", body: "A model result used in a review should be scored against written criteria, and the score should stay with the work." },
      { title: "Reporting that still changes hands", body: "A draft report can move to the person who has to accept it, with that step written into the workflow." },
    ],
    capabilities: [
      {
        pillar: "data",
        title: "Extraction and classification",
        body: "People classify or extract defined fields from financial text and structured records. A second person can review the submission.",
        availability: "First release",
      },
      {
        pillar: "intelligence",
        title: "Evaluation of model outputs",
        body: "People score extractions, classifications, or answers against criteria the project approves.",
        availability: "First release",
      },
      {
        pillar: "engineering",
        title: "Reporting workflows",
        body: "An internal assistant or a reporting workflow is a project. Access rules and approval steps are part of the scope.",
        availability: "First release",
      },
    ],
    useCases: [
      {
        id: "document-intelligence",
        title: "Document and record classification",
        challenge: "Filings, statements, and messages mix structured fields with prose, and someone still has to check what was extracted.",
        approach: "The project names the documents and the fields. People extract or classify them, and a second person reviews the work.",
        capabilities: "Annotation, classification, and quality review.",
        value: "A reviewed field set tied to the source document.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "data-classification",
        title: "Transaction and account labels",
        challenge: "Records need the categories the organization already uses.",
        approach: "Write the label set. People apply it. Review is separate from the person who labeled the row.",
        capabilities: "Classification of text and structured records.",
        value: "A labeled set with a review decision on the work.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "risk-workflows",
        title: "Review of model outputs",
        challenge: "A team wants model outputs in a review path scored against written criteria.",
        approach: "Approve the rubric. People score the outputs. The workflow records who accepted the score.",
        capabilities: "Human evaluation. A workflow can hold the score when that application is in scope.",
        value: "A score and an acceptance decision that stay with the work.",
        pillar: "intelligence",
        availability: "First release",
        href: "/services/data/evaluation",
      },
      {
        id: "reporting-workflow",
        title: "Reporting workflows",
        challenge: "Draft reports and extracted fields still have to reach the person who accepts them.",
        approach: "The project names the source systems, the fields, and the approval step. Credentials stay on the server.",
        capabilities: "An integration or workflow project, with a recorded handoff.",
        value: "A reporting path and a record of what was approved.",
        pillar: "engineering",
        availability: "First release",
        href: "/services/engineering/agents",
      },
    ],
    limit: "Document work, evaluation, and application projects can be commissioned now.",
  },
  {
    slug: "software",
    title: "Technology and software",
    summary: "Prepare code examples, evaluate model outputs, and build assistants that wait for a person to accept a change.",
    applications: ["Code and example preparation", "Evaluation and training", "Coding assistants"],
    introduction:
      "Software teams use Americantriangle to prepare examples, evaluate engineering outputs, and build internal tools. Preparing those examples does not train a model. A training engagement is a separate project and is not a foundation-model platform.",
    challenges: [
      { title: "More code than reviewers", body: "Examples, labels, and corrections can be scoped for the repositories and instructions the team defines." },
      { title: "Outputs that need a score", body: "Code, explanations, and technical answers can be judged by people against written criteria." },
      { title: "A model the team wants improved", body: "Training starts when the model, the dataset, and the result are named. It is a project, not a shared training platform." },
      { title: "Changes that still need acceptance", body: "An assistant can draft a patch or a test. A person accepts it before it lands." },
    ],
    capabilities: [
      {
        pillar: "data",
        title: "Code and example preparation",
        body: "People write, label, or correct code-related examples. The approved set can be exported. That export is not a trained model.",
        availability: "First release",
      },
      {
        pillar: "data",
        title: "Feedback on coding outputs",
        body: "People rank or compare explanations and patches. The record is the preference set.",
        availability: "First release",
      },
      {
        pillar: "intelligence",
        title: "Evaluation of engineering outputs",
        body: "People score coding and technical items. The decision stays with the submission.",
        availability: "First release",
      },
      {
        pillar: "intelligence",
        title: "Training and fine-tuning",
        body: "A training engagement names the model, the dataset, and the result. Automated benchmark suites are discussed separately.",
        availability: "Later",
      },
      {
        pillar: "engineering",
        title: "Engineering tools",
        body: "A coding assistant or a test workflow is built with a written tool list and an approval step.",
        availability: "First release",
      },
    ],
    useCases: [
      {
        id: "code-examples",
        title: "Code and example preparation",
        challenge: "A team needs reviewed examples, labels, or corrections before any training discussion.",
        approach: "The schema and the source repositories are named first. People write or correct the examples, and a different person reviews them.",
        capabilities: "Training-data preparation and quality review. This does not train a model.",
        value: "A versioned set of examples the organization can export.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "model-evaluation",
        title: "Evaluation of engineering outputs",
        challenge: "A team needs coding or technical outputs judged against criteria it wrote.",
        approach: "People score the items. Someone other than the author reviews the submission.",
        capabilities: "Human evaluation. Automated benchmark suites are scoped separately.",
        value: "A score that stays with the submission.",
        pillar: "intelligence",
        availability: "First release",
        href: "/services/data/evaluation",
      },
      {
        id: "model-training",
        title: "Model training and fine-tuning",
        challenge: "A team wants a named model improved on a named dataset, with a result it can inspect.",
        approach: "The engagement names the model, the dataset, and the result to record. It starts when that scope is agreed. Preparing the examples is a separate data service.",
        capabilities: "A project-based training or fine-tuning engagement. Americantriangle does not operate a foundation-model training platform.",
        value: "A recorded result for the model and the dataset that were named.",
        pillar: "intelligence",
        availability: "Later",
        href: "/services/intelligence",
      },
      {
        id: "coding-assistants",
        title: "Coding assistants",
        challenge: "Engineers want a draft of a change inside a repository they control, and a person still has to accept it.",
        approach: "The project names the repository, the tools, and the approval step. The assistant does not merge on its own.",
        capabilities: "An agent or application project. Example preparation, if needed, stays a data engagement.",
        value: "A workflow and a record of what a person approved.",
        pillar: "engineering",
        availability: "First release",
        href: "/services/engineering/agents",
      },
      {
        id: "software-testing",
        title: "Test drafting",
        challenge: "Teams repeat test drafting and need to know what was proposed and who accepted it.",
        approach: "A workflow proposes tests against the project's instructions and records the approval.",
        capabilities: "Workflow automation with a written tool list.",
        value: "A test draft and an approval inside the project.",
        pillar: "engineering",
        availability: "First release",
        href: "/services/engineering/agents",
      },
    ],
    limit: "Example preparation, human evaluation, and engineering projects can be commissioned now. A training run is scoped separately and is not a training platform.",
  },
  {
    slug: "education",
    title: "Education and research",
    summary: "Organize course and research material, score generated answers, and build assistants limited to sources you authorize.",
    applications: ["Course and research text", "Scoring answers and summaries", "Learning and research applications"],
    introduction:
      "Education and research organizations use Americantriangle to prepare materials they are allowed to use, score generated answers, and build assistants that stay inside those sources.",
    challenges: [
      { title: "Large bodies of material", body: "Courses, papers, and notes need a shared taxonomy before they can be searched or reused." },
      { title: "Summaries that need a reviewer", body: "A summary or a label is checked when the project says so, and the decision stays with the work." },
      { title: "Questions against a known course set", body: "Learners can be limited to materials the organization authorizes, with a person able to approve what is released." },
      { title: "Sources a reader can trace", body: "A research assistant should show the material it used." },
    ],
    capabilities: [
      {
        pillar: "data",
        title: "Educational and research text",
        body: "People classify, annotate, or prepare text from materials the project names. Image and audio course material is discussed separately.",
        availability: "First release",
      },
      {
        pillar: "intelligence",
        title: "Evaluation of answers and summaries",
        body: "People score outputs against a rubric. The score is the record.",
        availability: "First release",
      },
      {
        pillar: "intelligence",
        title: "A research engagement",
        body: "A study can be named with a question, a method, and a result to record.",
        availability: "Later",
      },
      {
        pillar: "engineering",
        title: "Learning and research applications",
        body: "A learning assistant or a document workflow is delivered as a project, limited to the sources in scope.",
        availability: "First release",
      },
    ],
    useCases: [
      {
        id: "educational-data",
        title: "Course and research text",
        challenge: "Notes, assignments, and references need a shared taxonomy before they can be reused.",
        approach: "Define the labels. People classify or annotate the text, and a second person reviews the batch.",
        capabilities: "Annotation, classification, and quality review of text.",
        value: "A reviewed teaching or research set the organization can export.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "answer-scoring",
        title: "Scoring answers and summaries",
        challenge: "Generated answers and summaries need to be judged against a rubric the organization wrote.",
        approach: "People score the outputs. The score stays with the item.",
        capabilities: "Human evaluation of model outputs.",
        value: "A score against the rubric, kept with the answer.",
        pillar: "intelligence",
        availability: "First release",
        href: "/services/data/evaluation",
      },
      {
        id: "research-documents",
        title: "Research document processing",
        challenge: "A group needs sources extracted or summarized without treating the summary as a finding.",
        approach: "The project names the sources the group provides. People extract or summarize, and review is separate when the instructions require it.",
        capabilities: "Document preparation. Evaluation of the summaries can be added when it is in scope.",
        value: "An extract or summary tied to the source and the reviewer.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "learning-systems",
        title: "Learning and research applications",
        challenge: "An organization wants people to ask questions of an authorized course or source set.",
        approach: "The project names the materials, the access rule, and where a person must approve a reply.",
        capabilities: "A custom application with retrieval over authorized documents.",
        value: "A workflow limited to the sources that were named.",
        pillar: "engineering",
        availability: "First release",
        href: "/services/engineering/applications",
      },
    ],
    limit: "Text preparation, evaluation, and application projects can be commissioned now. A research study is scoped before it starts.",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing and industrial operations",
    summary: "Classify operational records now. Visual inspection is discussed when image work is in scope. Maintenance workflows are built as projects.",
    applications: ["Quality and inspection records", "Visual inspection", "Maintenance workflows"],
    introduction:
      "Industrial teams can start with logs, checklists, and other operational records. Visual inspection depends on image annotation, which is not a current service. A maintenance workflow can be built as a project with a person approving the next step.",
    challenges: [
      { title: "Records outside the camera", body: "Logs, checklists, and sensor exports can be classified when the schema is defined." },
      { title: "Visual checks", body: "Image and video labeling needs its own tools. That work is specified before it starts, and it is not a current service." },
      { title: "A defect call someone else checks", body: "A quality decision on a written or structured record can be reviewed by a second person." },
      { title: "Maintenance that changes hands", body: "A workflow can record what was flagged and who cleared the next step." },
    ],
    capabilities: [
      {
        pillar: "data",
        title: "Operational records",
        body: "People classify or extract text and structured operations data. The review stays with the submission.",
        availability: "First release",
      },
      {
        pillar: "data",
        title: "Image and video annotation",
        body: "Visual inspection data can be specified. Image and video annotation are not a current service.",
        availability: "Later",
      },
      {
        pillar: "intelligence",
        title: "Evaluation of described outputs",
        body: "People can score a written or structured model output against approved criteria. An automated vision benchmark is not a current service.",
        availability: "First release",
      },
      {
        pillar: "engineering",
        title: "Maintenance workflows",
        body: "A maintenance or handoff workflow is a project. Deployment records the release. It is not a live plant monitor.",
        availability: "First release",
      },
    ],
    useCases: [
      {
        id: "defect-detection",
        title: "Quality and inspection records",
        challenge: "Quality teams need defect reports, checklists, and logs classified, and a second person to check the decision.",
        approach: "Define the criteria. People classify the records. Review is separate from the person who marked the row.",
        capabilities: "Classification and quality review of text and structured records. This is not image labeling.",
        value: "A reviewed quality record tied to the source report.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "vision-inspection",
        title: "Visual inspection",
        challenge: "A plant wants images or video labeled for inspection, including defect marks on the image itself.",
        approach: "Write the view, the labels, and the review rule. Image and video annotation starts when that format is in scope.",
        capabilities: "Image and video annotation, discussed as a data engagement. It is not a current service, and it is not an installed camera system.",
        value: "An inspection brief the organization can use when image work is in scope.",
        pillar: "data",
        availability: "Later",
        href: "/services/data",
      },
      {
        id: "predictive-maintenance",
        title: "Maintenance workflows",
        challenge: "Maintenance signals and approvals are scattered, and the team wants one path for what was flagged and who cleared it.",
        approach: "The project names the signals, the handoff, and the person who approves the next step.",
        capabilities: "Workflow automation and integration. Structured maintenance records can be prepared as data work when they are needed.",
        value: "A maintenance record and an approval. Not a forecast of failure.",
        pillar: "engineering",
        availability: "First release",
        href: "/services/engineering/agents",
      },
    ],
    limit: "Operational records and maintenance projects can be commissioned now. Image and video inspection is scoped separately.",
  },
  {
    slug: "retail",
    title: "Retail and e-commerce",
    summary: "Enrich product text, review support and recommendation outputs, and automate replies a person approves before they are sent.",
    applications: ["Product data", "Review of replies and suggestions", "Customer support workflows"],
    introduction:
      "Retail teams use Americantriangle to prepare catalog text, score support and recommendation outputs, and build workflows that wait for a person before a customer sees the result.",
    challenges: [
      { title: "Catalogs with missing attributes", body: "Categories and attributes have to be defined before people correct the product text." },
      { title: "Support conversations", body: "Conversation text can be prepared when the source and the handling rule are named." },
      { title: "Suggestions that need a review", body: "Ranked products or drafted replies can be scored against written criteria before they are treated as the storefront." },
      { title: "Replies that should not send themselves", body: "A draft can wait for approval. The tool list and the approval step are part of the project." },
    ],
    capabilities: [
      {
        pillar: "data",
        title: "Catalog text",
        body: "People apply categories, attributes, or corrections to product text. A second person can review the batch.",
        availability: "First release",
      },
      {
        pillar: "data",
        title: "Support-conversation preparation",
        body: "Support text can be labeled or compared when the project defines the material.",
        availability: "First release",
      },
      {
        pillar: "intelligence",
        title: "Evaluation of replies and suggestions",
        body: "People score replies or ranked suggestions against criteria the project approves.",
        availability: "First release",
      },
      {
        pillar: "engineering",
        title: "Support and operations workflows",
        body: "A support assistant or an operational workflow is delivered with an agreed tool list and a handoff.",
        availability: "First release",
      },
    ],
    useCases: [
      {
        id: "product-data",
        title: "Product data",
        challenge: "Catalog attributes are missing or inconsistent, and the corrected text needs a reviewer.",
        approach: "Define the attribute schema. People fill or correct the product text, and a different person reviews the batch.",
        capabilities: "Classification and enrichment of product text.",
        value: "Reviewed catalog text the organization can export.",
        pillar: "data",
        availability: "First release",
        href: "/services/data/annotation",
      },
      {
        id: "recommendations",
        title: "Review of product suggestions",
        challenge: "A retailer wants product suggestions judged against written criteria before they are treated as the storefront.",
        approach: "People score ranked suggestions against the criteria. Building the storefront workflow is a separate engineering project.",
        capabilities: "Human evaluation of model outputs.",
        value: "A score against the criteria the retailer approved.",
        pillar: "intelligence",
        availability: "First release",
        href: "/services/data/evaluation",
      },
      {
        id: "customer-support",
        title: "Customer support workflows",
        challenge: "Support replies repeat, and a draft still needs a person before it is sent.",
        approach: "A workflow drafts from material the organization has authorized and waits for approval.",
        capabilities: "An agent or automation project. Support text can be labeled first when that data work is in scope.",
        value: "A draft, an approval, and a record of what was sent.",
        pillar: "engineering",
        availability: "First release",
        href: "/services/engineering/agents",
      },
    ],
    limit: "Catalog text, evaluation, and support projects can be commissioned now.",
  },
] as const satisfies readonly Industry[];

export function industryBySlug(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

export function casesForPillar(pillar: IndustryPillar) {
  return industries.flatMap((industry) =>
    industry.useCases
      .filter((useCase) => useCase.pillar === pillar)
      .map((useCase) => ({ industry, useCase })),
  );
}
