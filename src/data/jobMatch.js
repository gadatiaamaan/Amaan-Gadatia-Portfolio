import { Bio, concepts, experienceYears, skills, strengths } from "./constants";
import { getEvidence } from "./evidence";

// Keyword matching that runs in the browser. It is used when the AI match is unavailable.

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const word = (pattern, flags = "i") => new RegExp(`(?<![\\w.])(?:${pattern})(?![\\w+#])`, flags);

// Skills that job posts write in more than one way. Others match their own name,
// with the same capitals so that words like "render" and "swift" don't count.
const SPELLINGS = {
  Java: word("Java"),
  C: word("C(?=\\s*(?:/|,|and)\\s*C\\+\\+)", ""),
  React: word("React(?:\\.?js)?"),
  "Node.js": word("Node(?:\\.?js)?"),
  "Next.js": word("Next\\.?js"),
  "Express.js": word("Express\\.?js"),
  "Apache Kafka": word("Kafka"),
  "Spring Data JPA / Hibernate": word("JPA|Hibernate"),
  "JSON Web Token (JWT)": word("JWTs?|JSON Web Tokens?"),
  AWS: word("AWS|Amazon Web Services"),
  PostgreSQL: word("Postgres(?:QL)?"),
  "SQL Server": word("(?:MS ?|Microsoft )?SQL Server|MSSQL"),
  "OpenAI API": word("OpenAI"),
  "Google Gemini": word("Gemini"),
  Claude: word("Claude|Anthropic"),
  "GitHub Copilot": word("Copilot"),
  "Visual Studio Code": word("VS ?Code|Visual Studio Code"),
  "Linux/Unix": word("Linux|Unix"),
  "RESTful APIs": word("REST(?:ful)?(?: APIs?| services?)?", ""),
  Microservices: word("micro-?services?(?: architecture)?"),
  "Distributed Systems": word("distributed (?:systems?|computing)"),
  "Object-Oriented Programming": word("OOP|object[- ]oriented(?: programming| design)?"),
  "Large Language Models": word("LLMs?|large language models?"),
  "Generative AI": word("gen(?:erative)? ?AI"),
  "CI/CD": word("CI ?/ ?CD|continuous (?:integration|delivery|deployment)"),
  "Agile / Scrum": word("agile|scrum"),
  "Unit Testing": word("unit tests?|unit testing"),
  "Integration Testing": word("integration tests?|integration testing"),
  "End-to-End Testing": word("(?:end-to-end|e2e) tests?(?:ing)?"),
};

// Requirements that are not tools
const BACKGROUND = [
  ["Computer science degree", word("(?:bachelor|master)['’]?s|computer science|BS ?/ ?MS"), ["georgia-tech", "purdue"]],
  ["AI and machine learning", word("machine learning|artificial intelligence|AI ?/ ?ML|ML|AI"), ["georgia-tech", "arc-agi", "oxford"]],
  ["Payments and financial systems", word("payments?|fintech|financial (?:services|systems|technology)|banking"), ["usaa"]],
  ["Accessibility", word("accessibility|WCAG|a11y|ARIA"), ["visionaid"]],
  ["High-volume, reliable systems", word("high[- ](?:volume|throughput|availability|scale)|scalab(?:le|ility)|fault[- ]toleran(?:t|ce)"), ["usaa"]],
  ["Monitoring and incident response", word("observability|monitoring|on-call|incident (?:response|management)"), ["usaa"]],
];

// How job posts ask for each strength. Single everyday words such as "communication"
// or "ownership" are left out, because they often describe the company or the product.
const STRENGTH_SPELLINGS = {
  "Problem solving": word("problem[- ]solv(?:ing|ers?)|solv(?:e|ing) (?:complex|hard|difficult|challenging) (?:\\w+ )?problems"),
  "Critical thinking": word("critical think(?:ing|ers?)|analytical (?:skills|mind(?:set)?|think(?:ing|ers?)|and problem)|sound judg(?:e)?ment"),
  Creativity: word("creativity|(?:creative|innovative) (?:and innovative )?(?:think(?:ing|ers?)|problem[- ]solv(?:ing|ers?)|solutions)"),
  "Attention to detail": word("attention to detail|detail[- ]oriented|eye for detail|meticulous"),
  "Systems thinking": word("systems think(?:ing|ers?)|think(?:ing)? in systems"),
  "Willingness to learn": word("(?:willing(?:ness)?|eager(?:ness)?|desire|ability|passion(?:ate)?|love) (?:to|for|about) learn(?:ing)?|(?:fast|quick|continuous|lifelong) learn(?:ing|ers?)|learn (?:new \\w+ )?quickly|growth mindset"),
  Adaptability: word("adaptab(?:le|ility)|adapt(?:ing)? (?:quickly|to)|fast[- ]paced|(?:comfortable|comfort|deal(?:ing)?|thrives?) (?:with|in) (?:ambiguity|ambiguous|change)"),
  Curiosity: word("curiosity|intellectually curious|curious (?:mind(?:set)?|and|about|person|engineers?)"),
  "Openness to feedback": word("(?:open(?:ness)? to|receptive to|receiv(?:e|ing)|accept(?:ing)?) (?:constructive )?(?:feedback|criticism)"),
  "Composure under pressure": word("(?:calm|composure|composed|work(?:ing)?|perform(?:ing)?)(?: well)? under pressure"),
  Communication: word("communication (?:and \\w+ )?skills|(?:strong|excellent|effective|clear|great) (?:\\w+ (?:and \\w+ )?)?communicat(?:ion|ors?)|communicate (?:\\w+ )?(?:clearly|effectively|complex|technical|with (?:\\w+ )?stakeholders)"),
  "Written communication": word("written (?:and (?:verbal|oral|spoken) )?communication|(?:strong|clear|excellent) writ(?:ing|ers?)|writ(?:e|ing) (?:clear |technical |good )*(?:documentation|docs|design doc(?:ument)?s)"),
  Teamwork: word("teamwork|team[- ]players?|cross[- ]functional(?:ly)?|collaborat(?:ive|ion) (?:skills|environment|team)|collaborate (?:closely )?with|(?:work(?:s|ing)? (?:well )?|part )(?:in|of|on|as part of) an? (?:\\w+ )?team(?: environment)?"),
  Leadership: word("leadership (?:skills|experience|abilities|qualities)|(?:demonstrated|proven|technical|strong) leadership|lead(?:ing)? (?:\\w+ )?(?:projects|initiatives|engineers|a team|teams)"),
  Mentoring: word("mentoring|mentorship|mentor (?:and \\w+ )?(?:\\w+ )?(?:engineers?|developers?|teammates|interns?|others|peers|members)"),
  Ownership: word("(?:tak(?:e|es|ing)|sense of|end-to-end|full|strong) ownership|own (?:\\w+ )?(?:features|projects|services|systems)|accountability"),
  Dependability: word("dependab(?:le|ility)|strong work ethic"),
  "Time management": word("time[- ]management|organizational skills|prioriti[sz]e|prioriti[sz]ation|manage (?:multiple|competing) (?:priorities|tasks|projects)|meet(?:ing)? deadlines"),
  Initiative: word("self[- ](?:starters?|motivated|directed|driven)|tak(?:e|es|ing) initiative|proactive(?:ly)?|bias for action|work(?:ing)? independently"),
  "Customer focus": word("customer[- ](?:focus(?:ed)?|obsess(?:ed|ion)|centric|first)|user[- ](?:focused|centric|empathy)|empathy|empathetic"),
};

// Common requirements that are not listed on this site, so the result can say so
const NOT_LISTED = [
  "Kubernetes", "Terraform", "Azure", "GCP", "Google Cloud", "GraphQL", "gRPC", "Redis", "Elasticsearch",
  "Cassandra", "DynamoDB", "Snowflake", "Spark", "Airflow", "Databricks", "PyTorch", "TensorFlow", "Jenkins",
  "Ansible", "Datadog", "Grafana", "Prometheus", "Angular", "Vue", "Svelte", "Django", "Flask", "FastAPI",
  "RabbitMQ", "Kotlin", "Swift", "Scala", "Rust", "Golang", "Ruby", "PHP", "C#", ".NET",
];

// The most years of experience a job asks for. "3-5 years" counts as 3. Other uses of
// "years", such as a company's age, don't have words about experience close by.
const YEARS = /(?<![\w.])(\d{1,2})\s*(?:\+|(?:-|–|to)\s*\d{1,2}\+?)?\s*(?:or more )?(?:years?|yrs?)(?![\w])['’]?(?=[^.\n]{0,60}(?:experience|building|developing|programming|software engineering|coding))/gi;
const yearsAsked = (text) => Math.max(0, ...[...text.matchAll(YEARS)].map(([, years]) => Number(years)));

const WORK_AUTHORIZATION = word("work authorization|(?:legally )?authorized to work|eligible to work|(?:visa|immigration|without|require|provide|offer) sponsorship|(?:US|U\\.S\\.|United States) citizen(?:s|ship)?");

export const matchByKeyword = (text) => {
  const requirements = [];
  const years = yearsAsked(text);
  if (years > 0) {
    requirements.push({
      requirement: `${years}+ years of experience`,
      status: years <= experienceYears ? "match" : "partial",
      evidence: ["usaa", "abraham"],
      note: `${experienceYears} years in software engineering roles, plus an internship.`,
    });
  }
  if (WORK_AUTHORIZATION.test(text)) {
    requirements.push({ requirement: "US work authorization", status: "match", evidence: [], note: `${Bio.workAuthorization}, so no sponsorship is needed.` });
  }
  BACKGROUND.forEach(([requirement, pattern, evidence]) => {
    if (pattern.test(text)) requirements.push({ requirement, status: "match", evidence, note: "" });
  });
  [...skills, ...concepts].flatMap((group) => group.skills).forEach(({ name }) => {
    if (!(SPELLINGS[name] || word(escape(name), "")).test(text)) return;
    const evidence = getEvidence(name).slice(0, 3).map(({ id }) => id);
    requirements.push({ requirement: name, status: evidence.length ? "match" : "partial", evidence, note: "" });
  });
  strengths.flatMap((group) => group.items).forEach(({ name, proof, evidence }) => {
    if (STRENGTH_SPELLINGS[name].test(text)) {
      requirements.push({ requirement: name, status: "match", evidence: evidence.slice(0, 3), note: proof });
    }
  });
  NOT_LISTED.forEach((name) => {
    if (word(escape(name), "").test(text)) requirements.push({ requirement: name, status: "gap", evidence: [], note: "" });
  });
  return { summary: "", requirements };
};
