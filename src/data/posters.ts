// Generated from "FLLMPT NeurIPS 2026-onsite-postersession.xlsx".

export interface Poster {
  id: number;
  title: string;
  authors: string[];
  session: 1 | 2;
}

export const posters: Poster[] = [
  { id: 19, session: 1, title: "Self-Sealing Reward Models: When Feedback Cannot Refute Itself", authors: ["Manoj Saravanan", "Rohit Kumar Salla"] },
  { id: 23, session: 1, title: "Novelty and Correctness: Task-Aligned Uncertainty Estimation in Vision-Language Models", authors: ["Kyoungwan Woo", "Ege Demir", "Stewart Jamieson"] },
  { id: 24, session: 1, title: "Reward Fusion is a Pairwise Contrast Problem: Why Ceiling Contact Can Harm Group Relative RL", authors: ["Zhenyu Zhang", "Dingyang Chen", "Yuan Ling", "Xinyang Shen", "Li Dong"] },
  { id: 25, session: 1, title: "Projected Distillation: On Learning to Solve Hard Problems from Close, Correct Targets", authors: ["Shripad V. Deshmukh", "Christian Bock", "Kangrui Ruan", "Abhijeet Awasthi", "Vijay Lingam", "Rein Houthooft", "Manish Prajapat"] },
  { id: 28, session: 1, title: "Using Reward Uncertainty to Induce Diverse Behaviour in Reinforcement Learning", authors: ["Anthony GX-Chen", "Ankit Anand", "Gheorghe Comanici", "Zaheer Abbas", "Eser Aygün", "David Smalling", "Shibl Mourad", "Doina Precup", "Andre Barreto", "Mark Rowland"] },
  { id: 29, session: 1, title: "Two Kinds of Nothing: Training Composition Decides Which Absence a Language Model Reads", authors: ["Samridh Aggarwal"] },
  { id: 33, session: 1, title: "PLC-DPO: Posterior Label Correction in Noisy and Ambiguous Preference Optimization", authors: ["Boryeong Cho", "Sumyeong Ahn", "Se-Young Yun"] },
  { id: 36, session: 1, title: "Adaptive Learning Intelligence: Toward a World Model Without Pretraining, or Post-Training as Online Timescale Separation", authors: ["Ali Aydın"] },
  { id: 39, session: 1, title: "Active Preference Learning under Deployment Shift and Ties", authors: ["Anass Al ammiri", "Sebastian Schmidt", "Stephan Günnemann"] },
  { id: 40, session: 1, title: "Towards continual in-context learning via training Cartridges at test time", authors: ["Hongyi Huang", "Kaitlyn Wang", "Ajay Anubolu", "Shayan Talaei", "Arshia Soltani Moakhar", "Amin Saberi", "Azalia Mirhoseini"] },
  { id: 41, session: 1, title: "What Is Lost in Post-Training? Default Collapse and the Loss of In-Context Steerability Across Diverse Perspectives", authors: ["Jessica Dierking", "Itai Shapira", "Niclas Boehmer"] },
  { id: 44, session: 1, title: "Learning Prefix-level Reasoning Rewards from Expert Demonstrations", authors: ["Claudio Fanconi", "Nicolás Astorga", "Mihaela van der Schaar"] },
  { id: 45, session: 1, title: "A Latent-Timescale Perspective on Continual Learning in Language Models", authors: ["Philipp Spohn", "Leander Girrbach", "Zeynep Akata"] },
  { id: 46, session: 1, title: "APM: Evaluating Style Personalization in LLMs with Arbitrary Preference Mappings", authors: ["Philipp Spohn", "Leander Girrbach", "Zeynep Akata"] },
  { id: 50, session: 1, title: "Dynamic Sampling is Adaptive Data Collection: A Closed-Form Selection Bias that Curricularizes Safety for Free", authors: ["Jonathon Romero", "Grant Collier Forbes", "Zixiang Tang", "Adrian Chan", "Yijin Wang", "Sriman Venkat Donthireddi"] },
  { id: 59, session: 1, title: "Subliminal Traits Persist Through Distillation.", authors: ["Abass Oguntade", "Shivam Arora"] },
  { id: 60, session: 1, title: "Privileged Context as Drift in On-Policy Self-Distillation", authors: ["Nick Rui", "Ravenor Davion"] },
  { id: 63, session: 1, title: "Evaluating Professional-Document Post-Training on Tool-Using Tasks", authors: ["Sushant Mehta"] },
  { id: 65, session: 1, title: "REGPO: Leveraging Regret-Based Feedback for Agentic Post-Training with Tree-Structured Sampling", authors: ["Chanwoo Park", "Ziyang Chen", "Asuman E. Ozdaglar", "Kaiqing Zhang"] },
  { id: 66, session: 1, title: "Context-Grounding Gains Are Mediated by Pre-existing Machinery: Auditing GRPO, SFT, and DPO", authors: ["Prakhar Gupta", "Vaibhav Gupta"] },
  { id: 68, session: 2, title: "Regularization in LLM post-training can anchor collective opinion", authors: ["Gabriel Smithline", "Celestine Mendler-Dünner"] },
  { id: 70, session: 2, title: "Confidence-Guided Policy Refinement for Iterative Code Debugging", authors: ["Daria Ozerova", "Ekaterina Trofimova", "Artem Zaitsev"] },
  { id: 72, session: 2, title: "Drop the Act: Probe-Filtered RL for Faithful Chain-of-Thought Reasoning", authors: ["Swapnil Parekh", "Naman Goyal"] },
  { id: 73, session: 2, title: "RLTL;DR: Self-improvement by Internalizing Self-generated Feedback", authors: ["Michael Kirchhof", "Eleonora Gualdoni", "Andrew Szot", "Khashayar Gatmiry", "Aryo Lotfi", "Omar Attia", "Abbas Kazerouni", "Sanjoy Chowdhury", "Alexander T Toshev"] },
  { id: 77, session: 2, title: "Frontier Learning: Training LLM Reasoners at the Edge of Capability", authors: ["Robin Faro", "Shyam Sundhar Ramesh", "Ilija Bogunovic", "Aurelien Lucchi"] },
  { id: 79, session: 2, title: "Diverse Alternative Reasoning Traces for Hard Math Problems", authors: ["Lukas Aichberger", "Adam Golinski", "Arno Blaas", "Arwen Bradley", "Jacob Mitchell Springer", "Mehrdad Farajtabar", "Michael Kirchhof", "Sinead Williamson"] },
  { id: 80, session: 2, title: "The RLVR Policy Shift Is Sparse and Predictable from the Base Model", authors: ["Jose Luis Cantarero", "Jezabel R Garcia", "Marcelo Marín", "Antonio Tiene", "Román Orús"] },
  { id: 81, session: 2, title: "Nash-Sufficient Experiments: Minimax Preference Alignment under Drift and Endogenous Feedback", authors: ["Manoj Saravanan"] },
  { id: 83, session: 2, title: "Amortized Off-Policy Evaluation for Continual LLM Deployment", authors: ["Younwoo Choi", "Leo Feng", "Vincent Liu", "Haanvid Lee"] },
  { id: 85, session: 2, title: "Many Biases, One Circuit: Post-Training Tunes a Pretrained Cue-Routing Mechanism", authors: ["Prakhar Gupta", "Terry Jingchen Zhang", "Florent Draye", "Bernhard Schölkopf", "Zhijing Jin"] },
  { id: 87, session: 2, title: "A Near-Zero Monitor Readout Is Not Evidence of Behavioral Control", authors: ["Zhe Zhou", "Tianhua Tao"] },
  { id: 90, session: 2, title: "Visually Grounded Reinforcement Learning for LLM Programmatic Animation Generation in Interactive Execution Environments", authors: ["Ravidu Suien Rammuni Silva", "Ahmad Lotfi", "Isibor Kennedy Ihianle", "Dr Golnaz Shahtahmassebi", "Jordan J. Bird"] },
  { id: 92, session: 2, title: "Less Abstention, More Bias? Demographic Bias Drift After Supervised Fine-Tuning", authors: ["Seema Guruvadoo", "Pavithra P M Nair", "Gilad Gressel", "Krishnashree Achuthan"] },
  { id: 93, session: 2, title: "On Repulsive and Attractive Teachers: Separating Correctness from Behavior in Self-Distillation", authors: ["Anton Baumann", "Akmal Ashirmatov", "Leo Schmidt-Traub", "Frederike Lübeck", "Jonas Hübotter", "Thomas Kleine Buening", "Andreas Krause"] },
  { id: 95, session: 2, title: "Cache-Aware Routing: Towards Efficient and Stable MoEs with Reinforcement Learning on Hardware Features", authors: ["Diego Calanzone", "Riyasat Ohib", "Pierre-Luc Bacon"] },
  { id: 96, session: 2, title: "Drift, Then Repair: A Safety Audit of Fine-Tuned Language Models", authors: ["Pratinav Seth", "Anshul Kaushal", "Saisab Sadhu", "Vinay kumar Sankarapu"] },
  { id: 99, session: 2, title: "Escaping the Base Policy: Reparameterized Policy Gradients for LLM Post-training", authors: ["Michel Ma", "Gabriel Sasseville", "Pierre-Luc Bacon"] },
  { id: 100, session: 2, title: "Format Compliance Masquerading as Reasoning Gain in Multimodal RLVR: A Case Study", authors: ["Guneesh Gupta", "Anshul Tripathi"] },
  { id: 112, session: 2, title: "Chain length is intrinsic time: process rewards and test-time compute as Bayesian information accounting", authors: ["Akshay Balsubramani"] },
  { id: 117, session: 2, title: "Which Environments Should LLMs Learn From? Predicting RL Utility Across Four Scales", authors: ["Varun Madan", "Brando Miranda", "Zhanke Zhou", "Jiarui Yan", "Srivatsava Daruru", "Elyas Obbad", "Sanmi Koyejo"] },
];
